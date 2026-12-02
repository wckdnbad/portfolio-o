import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import commits from "@/data/commits.json";

export const alt = "Joel Cyril Odoom: 3,000+ commits, 700,000 people, built from Accra";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#f4f4f0";
const INK = "#111512";
const INK2 = "#4b524d";
const INK3 = "#8b918c";
const LINE = "#d7d8d1";
const SIGNAL = "#0f6b4a";

const pad = (n: number) => String(n).padStart(2, "0");

// The last 30 weeks of the commit field, drawn as a strip along the bottom.
function recentWeeks(days: Record<string, number>, until: string, weeks: number) {
  const end = new Date(until + "T00:00:00Z");
  const start = new Date(end);
  start.setUTCDate(end.getUTCDate() - ((end.getUTCDay() + 6) % 7) - (weeks - 1) * 7);
  const cols: number[][] = [];
  for (let w = 0; w < weeks; w++) {
    const col: number[] = [];
    for (let d = 0; d < 7; d++) {
      const t = new Date(start);
      t.setUTCDate(start.getUTCDate() + w * 7 + d);
      if (t > end) {
        col.push(-1);
        continue;
      }
      const key = `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`;
      col.push(days[key] ?? 0);
    }
    cols.push(col);
  }
  return cols;
}

export default async function OpengraphImage() {
  const [bold, medium] = await Promise.all([
    readFile(join(process.cwd(), "assets/InterTight-700.ttf")),
    readFile(join(process.cwd(), "assets/InterTight-500.ttf")),
  ]);
  const { days, total, generated } = commits as { days: Record<string, number>; total: number; generated: string };
  const cols = recentWeeks(days, generated, 34);
  const cell = 17;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: PAPER, padding: "60px 72px 56px", fontFamily: "Inter Tight" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: INK, fontWeight: 700 }}>
          <div style={{ display: "flex", flexWrap: "wrap", width: 22, gap: 4 }}>
            {[INK, INK, INK, SIGNAL].map((c, i) => (
              <div key={i} style={{ width: 9, height: 9, borderRadius: 9, background: c }} />
            ))}
          </div>
          Joel Cyril Odoom
          <span style={{ color: INK3, fontWeight: 500 }}>· Software Engineer</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", marginTop: 36, fontSize: 72, lineHeight: 1.0, letterSpacing: -2.5, fontWeight: 700, color: INK }}>
          <div style={{ display: "flex" }}>
            <span style={{ color: SIGNAL, marginRight: 18 }}>{total.toLocaleString("en-GB")}</span>commits.
          </div>
          <div>700,000 people.</div>
          <div>Built from Accra.</div>
        </div>

        <div style={{ display: "flex", marginTop: "auto", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ display: "flex" }}>
            {cols.map((col, ci) => (
              <div key={ci} style={{ display: "flex", flexDirection: "column" }}>
                {col.map((n, di) => {
                  const q = n > 0 ? Math.min(1, Math.sqrt(n) / Math.sqrt(14)) : 0;
                  const r = n < 0 ? 0 : n === 0 ? 3 : 5 + 7 * q;
                  const bg = n <= 0 ? LINE : n >= 10 ? SIGNAL : q > 0.55 ? INK : q > 0.3 ? INK2 : INK3;
                  return (
                    <div key={di} style={{ width: cell, height: cell, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {r > 0 && <div style={{ width: r, height: r, borderRadius: r, background: bg }} />}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", fontSize: 20, color: INK2, gap: 6 }}>
            <span>React · Next.js · React Native</span>
            <span style={{ color: INK3 }}>Rails · Node.js · AI products</span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Inter Tight", data: bold, weight: 700 }, { name: "Inter Tight", data: medium, weight: 500 }] },
  );
}
