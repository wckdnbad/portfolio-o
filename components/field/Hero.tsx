"use client";

import { useEffect, useMemo, useState } from "react";
import CommitField from "./CommitField";

type Props = { days: Record<string, number>; total: number; until: string };

const INTRO_MS = 1600;

function useCountUp(target: number, ms: number) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return n;
}

export default function Hero({ days, total, until }: Props) {
  const n = useCountUp(total, INTRO_MS + 300);
  const perYear = useMemo(() => {
    const byYear = new Map<number, number>();
    for (const [k, c] of Object.entries(days)) {
      const y = Number(k.slice(0, 4));
      byYear.set(y, (byYear.get(y) ?? 0) + c);
    }
    return [...byYear.entries()].sort((a, b) => a[0] - b[0]).map(([year, total]) => ({ year, total }));
  }, [days]);

  return (
    <section id="top" className="pt-8 sm:pt-16">
      <h1 className="font-display max-w-[15ch] text-[clamp(2.6rem,7.2vw,6.2rem)] font-semibold leading-[0.95] tracking-[-0.035em] [text-wrap:balance]">
        <span className="tabular" style={{ color: "var(--signal)" }}>
          {n.toLocaleString("en-GB")}
        </span>{" "}
        commits. 700,000 people. Built from Accra.
      </h1>

      <div className="mt-8 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
        <p className="max-w-[56ch] text-[1.05rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
          I&apos;m Joel, a frontend-first full-stack engineer. I build the pension and investment software that 700,000+
          Ghanaians rely on, and AI products on the side. React, Next.js and React Native up front; Rails and Node.js
          behind.
        </p>
        <a
          href="#work"
          className="group inline-flex items-center gap-2 self-start justify-self-start rounded-full px-5 py-3 text-sm font-medium transition-colors sm:self-end sm:py-2.5"
          style={{ background: "var(--ink)", color: "var(--paper)" }}
        >
          See the work
          <span aria-hidden className="transition-transform group-hover:translate-y-0.5">
            ↓
          </span>
        </a>
      </div>

      <div className="mt-12 sm:mt-14">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em]" style={{ color: "var(--ink-3)" }}>
          <span>
            One dot per day since 2023<span className="hidden sm:inline"> · darker = more shipped</span>
          </span>
          <span className="hidden sm:inline">Move through it · click to send a ripple</span>
          <span className="sm:hidden">Tap a dot</span>
        </div>
        <CommitField days={days} fromYear={2023} until={until} introMs={INTRO_MS} />
        <p className="mt-6 font-mono text-xs tabular" style={{ color: "var(--ink-2)" }}>
          {perYear.map((y, i) => (
            <span key={y.year}>
              {i > 0 && <span style={{ color: "var(--ink-3)" }}> → </span>}
              {y.total.toLocaleString("en-GB")}
            </span>
          ))}
          <span style={{ color: "var(--signal)" }}> · still speeding up</span>
        </p>
      </div>
    </section>
  );
}
