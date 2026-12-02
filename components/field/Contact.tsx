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
      <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
        <button
          type="button"
          onClick={copy}
          className="group inline-flex items-center justify-between gap-3 rounded-full border py-2 pl-5 pr-2 font-mono text-[13px] transition-colors hover:border-[var(--signal)] sm:justify-start sm:py-3.5 sm:pl-6 sm:pr-3 sm:text-sm"
          style={{ borderColor: "var(--ink)" }}
          aria-live="polite"
        >
          {EMAIL}
          <span
            className="rounded-full px-3 py-2 text-[11px] font-medium sm:px-2.5 sm:py-0.5"
            style={{ background: copied ? "var(--signal)" : "var(--ink)", color: "var(--paper)" }}
          >
            {copied ? "Copied" : "Copy"}
          </span>
        </button>
        <div className="grid grid-cols-3 gap-2 sm:flex sm:gap-0">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="rounded-full border px-3 py-3 text-center text-sm font-medium transition-colors max-sm:hover:border-[var(--ink)] sm:border-0 sm:px-4 sm:underline sm:decoration-[var(--line)] sm:underline-offset-4 sm:hover:decoration-[var(--signal)]"
              style={{ borderColor: "var(--line)" }}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
