"use client";

import { useState } from "react";
import { SectionLabel } from "./Work";

const EMAIL = "cyrilodm26@gmail.com";

const LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/cyrilodm" },
  { label: "GitHub", href: "https://github.com/wckdnbad" },
  { label: "CV (PDF)", href: "/joel-cyril-odoom-cv.pdf" },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="scroll-mt-24">
      <SectionLabel>Contact</SectionLabel>
      <h2 className="font-display max-w-[14ch] text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[0.95] tracking-[-0.035em] [text-wrap:balance]">
        Need someone who ships? Let&apos;s talk.
      </h2>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={copy}
          className="group inline-flex items-center gap-3 rounded-full border px-6 py-3.5 font-mono text-sm transition-colors hover:border-[var(--signal)]"
          style={{ borderColor: "var(--ink)" }}
          aria-live="polite"
        >
          {EMAIL}
          <span
            className="rounded-full px-2.5 py-0.5 text-[11px] font-medium"
            style={{ background: copied ? "var(--signal)" : "var(--ink)", color: "var(--paper)" }}
          >
            {copied ? "Copied" : "Copy"}
          </span>
        </button>
        {LINKS.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target={l.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="rounded-full px-4 py-3 text-sm font-medium underline decoration-[var(--line)] underline-offset-4 transition-colors hover:decoration-[var(--signal)]"
          >
            {l.label}
          </a>
        ))}
      </div>
    </section>
  );
}
