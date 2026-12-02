"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const systemTheme = (): Theme => (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

function currentTheme(): Theme {
  const set = document.documentElement.dataset.theme;
  return set === "light" || set === "dark" ? set : systemTheme();
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(currentTheme());
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => setTheme(currentTheme());
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    // Picking the system's own theme clears the override, so the site follows the OS again.
    if (next === systemTheme()) {
      delete document.documentElement.dataset.theme;
      try {
        localStorage.removeItem("theme");
      } catch {}
    } else {
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {}
    }
    setTheme(next);
  };

  const dark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className="grid h-9 w-9 place-items-center rounded-full border transition-colors hover:border-[var(--ink)]"
      style={{ borderColor: "var(--line)", color: "var(--ink)" }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden className="overflow-visible">
        {/* A sun whose rays fold away and whose disc is bitten into a crescent. */}
        <mask id="theme-moon">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <circle
            cx={dark ? 17 : 30}
            cy={dark ? 7 : -6}
            r="7"
            fill="black"
            style={{ transition: "cx 0.4s ease, cy 0.4s ease" }}
          />
        </mask>
        <circle
          cx="12"
          cy="12"
          r={dark ? 8.5 : 5}
          fill="currentColor"
          mask="url(#theme-moon)"
          style={{ transition: "r 0.4s ease" }}
        />
        <g
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          style={{
            transformOrigin: "12px 12px",
            transform: dark ? "rotate(45deg) scale(0)" : "none",
            opacity: dark ? 0 : 1,
            transition: "transform 0.4s ease, opacity 0.3s ease",
          }}
        >
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1="12" y1="1.5" x2="12" y2="3.5" transform={`rotate(${a} 12 12)`} />
          ))}
        </g>
      </svg>
    </button>
  );
}
