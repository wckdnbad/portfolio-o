import commits from "@/data/commits.json";
import Hero from "@/components/field/Hero";
import Work from "@/components/field/Work";
import About from "@/components/field/About";
import Contact from "@/components/field/Contact";

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  const { days, total, generated } = commits as { days: Record<string, number>; total: number; generated: string };

  return (
    <div className="mx-auto max-w-[1200px] px-[max(20px,env(safe-area-inset-left))] sm:px-8">
      <header
        className="sticky top-0 z-20 -mx-[max(20px,env(safe-area-inset-left))] flex items-center justify-between px-[max(20px,env(safe-area-inset-left))] py-4 backdrop-blur-md sm:-mx-8 sm:px-8"
        style={{ background: "color-mix(in srgb, var(--paper) 82%, transparent)" }}
      >
        <a href="#top" className="font-display text-[15px] font-semibold tracking-[-0.01em]">
          Joel Cyril Odoom
        </a>
        <nav className="flex items-center gap-5 text-sm" style={{ color: "var(--ink-2)" }}>
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="transition-colors hover:text-[var(--ink)]">
              {n.label}
            </a>
          ))}
        </nav>
      </header>

      <main className="space-y-28 pb-24 sm:space-y-40">
        <Hero days={days} total={total} until={generated} />
        <Work />
        <About />
        <Contact />
      </main>

      <footer
        className="flex flex-wrap justify-between gap-3 border-t py-8 font-mono text-[11px] uppercase tracking-[0.1em]"
        style={{ borderColor: "var(--line)", color: "var(--ink-3)" }}
      >
        <span>Designed and built by Joel in Accra</span>
        <span>Dots from my git history · updated {generated}</span>
      </footer>
    </div>
  );
}
