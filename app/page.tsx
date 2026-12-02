import commits from "@/data/commits.json";
import Header from "@/components/field/Header";
import Hero from "@/components/field/Hero";
import Work from "@/components/field/Work";
import About from "@/components/field/About";
import Contact from "@/components/field/Contact";

export default function Home() {
  const { days, total, generated } = commits as { days: Record<string, number>; total: number; generated: string };

  return (
    <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
      <Header />

      <main className="space-y-24 pb-20 sm:space-y-40 sm:pb-24">
        <Hero days={days} total={total} until={generated} />
        <Work />
        <About />
        <Contact />
      </main>

      <footer
        className="flex flex-col gap-2 border-t py-8 pb-[max(2rem,env(safe-area-inset-bottom))] font-mono text-[11px] uppercase tracking-[0.1em] sm:flex-row sm:justify-between"
        style={{ borderColor: "var(--line)", color: "var(--ink-3)" }}
      >
        <span>Designed and built by Joel in Accra</span>
        <span>
          Dots from my git history · <span className="whitespace-nowrap">updated {generated}</span>
        </span>
      </footer>
    </div>
  );
}
