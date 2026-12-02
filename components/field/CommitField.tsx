"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** Commit counts keyed by YYYY-MM-DD. */
  days: Record<string, number>;
  /** First year drawn. */
  fromYear: number;
  /** Last day drawn (YYYY-MM-DD); later days are left out. */
  until: string;
  /** Length of the intro sweep in ms. */
  introMs?: number;
};

type Dot = {
  x: number;
  y: number;
  count: number;
  key: string;
  order: number;
  // animated state
  ox: number;
  oy: number;
  s: number;
};

type Ripple = { x: number; y: number; t0: number };

type Hover = { key: string; count: number; x: number; y: number } | null;

const COLS = 54;
const LABEL_H = 22;

const pad = (n: number) => String(n).padStart(2, "0");
const keyOf = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const mondayIndex = (d: Date) => (d.getDay() + 6) % 7;

function formatDay(key: string) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function CommitField({ days, fromYear, until, introMs = 1600 }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hover, setHover] = useState<Hover>(null);
  const [height, setHeight] = useState(560);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const readColors = () => {
      const css = getComputedStyle(document.documentElement);
      const color = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
      return {
        ink: color("--ink", "#111512"),
        ink2: color("--ink-2", "#4b524d"),
        ink3: color("--ink-3", "#8b918c"),
        line: color("--line", "#d7d8d1"),
        signal: color("--signal", "#0f6b4a"),
      };
    };
    let C = readColors();

    const untilDate = new Date(until + "T00:00:00");
    const lastYear = untilDate.getFullYear();
    const years: number[] = [];
    for (let y = fromYear; y <= lastYear; y++) years.push(y);

    let dots: Dot[] = [];
    let cell = 20;
    let width = 0;
    let dpr = 1;
    let vertical = false;
    const labels: { year: number; x: number; y: number; total: number }[] = [];

    function layout() {
      width = wrap!.clientWidth;
      vertical = width < 640;
      dots = [];
      labels.length = 0;
      let order = 0;
      let h = 0;

      // Each year: weeks run along one axis, weekdays along the other.
      // Wide screens stack years as horizontal bands; phones set them side by
      // side as tall columns, which roughly doubles the dot size.
      if (vertical) {
        const gapCols = 1.4;
        const span = years.length * 7 + (years.length - 1) * gapCols;
        cell = Math.min(width / span, 16);
        const left = (width - cell * span) / 2;
        const top = LABEL_H * 2;
        let maxWeeks = 0;
        years.forEach((year, yi) => {
          const x0 = left + yi * (7 + gapCols) * cell;
          let yearTotal = 0;
          const jan1 = new Date(year, 0, 1);
          const offset = mondayIndex(jan1);
          for (let d = new Date(jan1); d.getFullYear() === year && d <= untilDate; d.setDate(d.getDate() + 1)) {
            const dayOfYear = Math.round((d.getTime() - jan1.getTime()) / 86400000);
            const week = Math.floor((dayOfYear + offset) / 7);
            maxWeeks = Math.max(maxWeeks, week + 1);
            const key = keyOf(d);
            const count = days[key] ?? 0;
            yearTotal += count;
            dots.push({ x: x0 + mondayIndex(d) * cell + cell / 2, y: top + week * cell + cell / 2, count, key, order: order++, ox: 0, oy: 0, s: 1 });
          }
          labels.push({ year, x: x0 + cell * 0.25, y: 13, total: yearTotal });
        });
        h = top + maxWeeks * cell;
      } else {
        cell = Math.min(width / COLS, 26);
        const gap = cell * 1.3;
        const left = (width - cell * COLS) / 2;
        years.forEach((year, yi) => {
          const top = yi * (LABEL_H + 7 * cell + gap);
          let yearTotal = 0;
          const jan1 = new Date(year, 0, 1);
          const offset = mondayIndex(jan1);
          for (let d = new Date(jan1); d.getFullYear() === year && d <= untilDate; d.setDate(d.getDate() + 1)) {
            const dayOfYear = Math.round((d.getTime() - jan1.getTime()) / 86400000);
            const col = Math.floor((dayOfYear + offset) / 7);
            const key = keyOf(d);
            const count = days[key] ?? 0;
            yearTotal += count;
            dots.push({ x: left + col * cell + cell / 2, y: top + LABEL_H + mondayIndex(d) * cell + cell / 2, count, key, order: order++, ox: 0, oy: 0, s: 1 });
          }
          labels.push({ year, x: left + cell * 0.25, y: top + 13, total: yearTotal });
        });
        h = years.length * (LABEL_H + 7 * cell) + (years.length - 1) * gap;
      }

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(h * dpr);
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${h}px`;
      setHeight(h);
    }

    layout();
    const total = dots.length;

    // pointer + ripples
    let px = -9999;
    let py = -9999;
    let active = false;
    const ripples: Ripple[] = [];
    let hoverKey = "";

    const toLocal = (e: PointerEvent) => {
      const r = canvas!.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    const pickDot = (x: number, y: number, reach: number) => {
      let best: Dot | null = null;
      let bestD = reach;
      for (const d of dots) {
        const dist = Math.hypot(d.x - x, d.y - y);
        if (dist < bestD) {
          bestD = dist;
          best = d;
        }
      }
      return best;
    };
    const showHover = (best: Dot | null) => {
      if (best && best.key !== hoverKey) {
        hoverKey = best.key;
        setHover({ key: best.key, count: best.count, x: best.x, y: best.y });
      } else if (!best && hoverKey) {
        hoverKey = "";
        setHover(null);
      }
    };

    let touchTimer = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const p = toLocal(e);
      px = p.x;
      py = p.y;
      active = true;
      showHover(pickDot(px, py, cell * 0.75));
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      active = false;
      hoverKey = "";
      setHover(null);
    };
    const onDown = (e: PointerEvent) => {
      const p = toLocal(e);
      if (e.pointerType === "touch") {
        // A tap lights up the lens where the finger landed and names the day;
        // both fade on their own, since there is no hover on a phone.
        px = p.x;
        py = p.y;
        active = true;
        showHover(pickDot(p.x, p.y, cell * 1.6));
        window.clearTimeout(touchTimer);
        touchTimer = window.setTimeout(() => {
          active = false;
          hoverKey = "";
          setHover(null);
        }, 2200);
      }
      if (reduce) return;
      ripples.push({ x: p.x, y: p.y, t0: performance.now() });
      if (ripples.length > 4) ripples.shift();
    };

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointerdown", onDown);

    const start = performance.now();
    let raf = 0;
    let visible = true;

    const easeOutBack = (t: number) => {
      const c1 = 1.70158;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    };

    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, width, canvas!.height / dpr);

      // year labels
      ctx!.font = `500 11px ${getComputedStyle(document.body).getPropertyValue("--font-mono") || "monospace"}`;
      ctx!.textBaseline = "alphabetic";
      for (const l of labels) {
        ctx!.fillStyle = C.ink2;
        ctx!.fillText(String(l.year), l.x, l.y);
        const w = ctx!.measureText(String(l.year)).width;
        ctx!.fillStyle = C.ink3;
        if (vertical) ctx!.fillText(l.total.toLocaleString("en-GB"), l.x, l.y + 16);
        else ctx!.fillText(`  ${l.total.toLocaleString("en-GB")} commits`, l.x + w, l.y);
      }

      const R = cell * 5;
      const elapsed = now - start;

      for (let i = ripples.length - 1; i >= 0; i--) if (now - ripples[i].t0 > 1800) ripples.splice(i, 1);

      for (const d of dots) {
        // intro: dots arrive in date order
        let intro = 1;
        if (!reduce) {
          const appear = (d.order / total) * introMs;
          intro = Math.max(0, Math.min(1, (elapsed - appear) / 380));
          if (intro <= 0) continue;
          intro = easeOutBack(intro);
        }

        let tx = 0;
        let ty = 0;
        let ts = 1;
        if (active && !reduce) {
          const dx = d.x - px;
          const dy = d.y - py;
          const dist = Math.hypot(dx, dy) || 1;
          const f = Math.exp(-(dist * dist) / (R * R));
          tx += (dx / dist) * f * cell * 1.1;
          ty += (dy / dist) * f * cell * 1.1;
          ts += f * 1.9;
        }
        for (const r of ripples) {
          const age = now - r.t0;
          const front = age * 0.9;
          const dx = d.x - r.x;
          const dy = d.y - r.y;
          const dist = Math.hypot(dx, dy) || 1;
          const band = cell * 2.6;
          const k = Math.exp(-((dist - front) ** 2) / (band * band)) * (1 - age / 1800);
          tx += (dx / dist) * k * cell * 1.4;
          ty += (dy / dist) * k * cell * 1.4;
          ts += k * 1.4;
        }
        d.ox += (tx - d.ox) * 0.16;
        d.oy += (ty - d.oy) * 0.16;
        d.s += (ts - d.s) * 0.16;

        const q = d.count ? Math.min(1, Math.sqrt(d.count) / Math.sqrt(14)) : 0;
        const base = d.count ? cell * (0.17 + 0.21 * q) : cell * 0.1;
        const r = Math.max(0.6, base * d.s * intro);

        ctx!.beginPath();
        ctx!.arc(d.x + d.ox, d.y + d.oy, r, 0, Math.PI * 2);
        if (!d.count) {
          ctx!.fillStyle = C.line;
        } else if (d.count >= 10) {
          ctx!.fillStyle = C.signal;
        } else {
          ctx!.fillStyle = q > 0.55 ? C.ink : q > 0.3 ? C.ink2 : C.ink3;
        }
        ctx!.fill();

        if (d.key === hoverKey) {
          ctx!.beginPath();
          ctx!.arc(d.x + d.ox, d.y + d.oy, r + 4, 0, Math.PI * 2);
          ctx!.strokeStyle = C.signal;
          ctx!.lineWidth = 1.5;
          ctx!.stroke();
        }
      }
    }
    raf = requestAnimationFrame(frame);

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(canvas);

    // Theme changes: pick up the new palette and send a wave down the field.
    const onTheme = () => {
      C = readColors();
      if (!reduce) {
        ripples.push({ x: width / 2, y: 0, t0: performance.now() });
        if (ripples.length > 4) ripples.shift();
      }
    };
    const themeObserver = new MutationObserver(onTheme);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
    darkQuery.addEventListener("change", onTheme);

    const ro = new ResizeObserver(() => {
      if (Math.abs(wrap.clientWidth - width) > 1) layout();
    });
    ro.observe(wrap);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(touchTimer);
      io.disconnect();
      themeObserver.disconnect();
      darkQuery.removeEventListener("change", onTheme);
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onDown);
    };
  }, [days, fromYear, until, introMs]);

  return (
    <div ref={wrapRef} className="relative w-full select-none" style={{ height }}>
      <canvas
        ref={canvasRef}
        className="block cursor-crosshair"
        style={{ touchAction: "pan-y" }}
        role="img"
        aria-label="A field of dots, one per day since January 2023. Larger dots are days with more commits."
      />
      {hover && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 whitespace-nowrap rounded-md px-2.5 py-1.5 font-mono text-[11px] shadow-sm"
          style={{
            left: `clamp(7.5rem, ${hover.x}px, calc(100% - 7.5rem))`,
            top: hover.y - 44,
            background: "var(--ink)",
            color: "var(--paper)",
          }}
        >
          {formatDay(hover.key)}
          <span style={{ color: "var(--ink-3)" }}> · </span>
          {hover.count === 0 ? "no commits" : `${hover.count} commit${hover.count === 1 ? "" : "s"}`}
        </div>
      )}
    </div>
  );
}
