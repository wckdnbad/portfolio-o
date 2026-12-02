"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const EMAIL = "cyrilodm26@gmail.com";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page behind the sheet and let Escape close it.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Close the sheet if the screen grows past the phone layout.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header
        className="sticky top-0 z-30 -mx-5 flex items-center justify-between border-b px-5 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-md transition-colors sm:-mx-8 sm:px-8 sm:py-4"
        style={{
          background: "color-mix(in srgb, var(--paper) 82%, transparent)",
          borderColor: scrolled ? "var(--line)" : "transparent",
        }}
      >
        <a href="#top" className="flex items-center gap-2.5 font-display text-[15px] font-semibold tracking-[-0.01em]">
          <span aria-hidden className="grid grid-cols-2 gap-[3px]">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="h-[5px] w-[5px] rounded-full"
                style={{ background: i === 3 ? "var(--signal)" : "var(--ink)" }}
              />
            ))}
          </span>
          Joel Cyril Odoom
        </a>

        <div className="flex items-center gap-2 sm:gap-5">
        <nav className="hidden items-center gap-6 text-sm sm:flex" style={{ color: "var(--ink-2)" }}>
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="transition-colors hover:text-[var(--ink)]">
              {n.label}
            </a>
          ))}
          <a
            href="/joel-cyril-odoom-cv.pdf"
            className="rounded-full border px-3.5 py-1.5 transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
            style={{ borderColor: "var(--line)" }}
          >
            CV
          </a>
        </nav>

        <ThemeToggle />

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-mr-2 flex h-10 items-center gap-2 rounded-full pl-2 pr-3 font-mono text-[11px] uppercase tracking-[0.12em] sm:hidden"
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden className="relative block h-3 w-4">
            <span
              className="absolute left-0 h-[1.5px] w-4 transition-transform duration-300"
              style={{ background: "var(--ink)", top: 3, transform: open ? "translateY(3px) rotate(45deg)" : "none" }}
            />
            <span
              className="absolute left-0 h-[1.5px] w-4 transition-transform duration-300"
              style={{ background: "var(--ink)", top: 9, transform: open ? "translateY(-3px) rotate(-45deg)" : "none" }}
            />
          </span>
        </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className="fixed inset-0 z-20 flex flex-col px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-24 transition-[opacity,visibility] duration-300 sm:hidden"
        style={{
          background: "var(--paper)",
          opacity: open ? 1 : 0,
          visibility: open ? "visible" : "hidden",
        }}
        aria-hidden={!open}
      >
        <nav className="flex flex-col">
          {[...NAV, { href: "/joel-cyril-odoom-cv.pdf", label: "CV" }].map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className="flex items-baseline gap-4 border-b py-4 transition-[transform,opacity] duration-500"
              style={{
                borderColor: "var(--line)",
                transform: open ? "none" : "translateY(12px)",
                opacity: open ? 1 : 0,
                transitionDelay: open ? `${80 + i * 50}ms` : "0ms",
              }}
            >
              <span className="font-mono text-[11px] tabular" style={{ color: "var(--ink-3)" }}>
                0{i + 1}
              </span>
              <span className="font-display text-[2.6rem] font-semibold leading-none tracking-[-0.03em]">{n.label}</span>
            </a>
          ))}
        </nav>
        <div className="mt-auto space-y-1 font-mono text-xs" style={{ color: "var(--ink-2)" }}>
          <a href={`mailto:${EMAIL}`} tabIndex={open ? 0 : -1} className="block py-1" style={{ color: "var(--signal)" }}>
            {EMAIL}
          </a>
          <div style={{ color: "var(--ink-3)" }}>Accra, Ghana · GMT</div>
        </div>
      </div>
    </>
  );
}
