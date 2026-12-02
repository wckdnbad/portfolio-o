"use client";

import { useEffect, useState } from "react";
import { SectionLabel } from "./Work";

function AccraClock() {
  const [time, setTime] = useState<string>("");
  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Accra" });
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular">{time || "--:--"}</span>;
}

const FACTS: { label: string; value: React.ReactNode }[] = [
  { label: "Based in", value: "Accra, Ghana" },
  {
    label: "Local time",
    value: (
      <>
        <AccraClock /> GMT · overlaps the UK and Europe
      </>
    ),
  },
  { label: "Day job", value: "Software Engineer, Petra Trust (2022 – now)" },
  { label: "Learning", value: "Interfaces for AI products" },
  { label: "Off the keyboard", value: "Lifting, chess, snooker" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24">
      <SectionLabel>About</SectionLabel>
      <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
        <div className="space-y-5 text-[1.05rem] leading-relaxed sm:text-[1.15rem]">
          <p>
            I started on the frontend of Phoenix in 2022, fixing bugs. Four years later I ship whole features, from the
            database to the screen, for software that moves people&apos;s pension savings.
          </p>
          <p style={{ color: "var(--ink-2)" }}>
            I care about the part users touch: forms that don&apos;t lose your work, numbers you can trust, screens that
            make sense on a cheap phone. Lately that means building interfaces where AI does real work and the person
            stays in control.
          </p>
        </div>
        <dl className="self-start border-t" style={{ borderColor: "var(--line)" }}>
          {FACTS.map((f) => (
            <div
              key={f.label}
              className="grid gap-1 border-b py-3 text-[15px] sm:grid-cols-[8.5rem_1fr] sm:gap-4 sm:text-sm"
              style={{ borderColor: "var(--line)" }}
            >
              <dt className="font-mono text-[11px] uppercase leading-5 tracking-[0.08em] sm:text-xs" style={{ color: "var(--ink-3)" }}>
                {f.label}
              </dt>
              <dd className="min-w-0">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
