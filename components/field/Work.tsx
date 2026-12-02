type Figure = { value: string; label: string };

type Project = {
  slug: string;
  years: string;
  title: string;
  kind: string;
  summary: string;
  figures: Figure[];
  stack: string;
  link?: { href: string; label: string };
};

const PROJECTS: Project[] = [
  {
    slug: "phoenix",
    years: "2023 – now",
    title: "Phoenix",
    kind: "Pension CRM · Petra Trust",
    summary:
      "The system Petra's staff use to run pensions: redemptions, transfers and loans backed by pension savings. I owned the frontend, then took features end to end through Rails, including loan onboarding, fixed deposits and treasury bills.",
    figures: [
      { value: "700k+", label: "customers managed" },
      { value: "2,300+", label: "loan requests" },
      { value: "#1", label: "frontend contributor" },
    ],
    stack: "React · Rails · PostgreSQL",
  },
  {
    slug: "psl",
    years: "2023 – now",
    title: "PSL Backoffice",
    kind: "Investment platform · Petra",
    summary:
      "A microservice platform for advisors. I moved file uploads from base64 in the database to S3, rewrote the workers' message bus so customer creation stopped failing, and turned long forms into multi-step drafts that never lose data.",
    figures: [
      { value: "3,100+", label: "customers" },
      { value: "10 → 20", label: "Node upgrade" },
      { value: "S3", label: "uploads, no more crashes" },
    ],
    stack: "React · Node.js · Hasura · Keycloak · Docker",
  },
  {
    slug: "ussd",
    years: "2024 – now",
    title: "USSD platform",
    kind: "Dial-in pensions for any phone · Petra",
    summary:
      "The service customers dial from any phone, no smartphone or data needed, to check balances, reset PINs and register. Under load, every request hit the database and timed out. I moved session and login state into Redis so it holds up.",
    figures: [],
    stack: "C# · .NET · Redis",
  },
  {
    slug: "forge",
    years: "2026",
    title: "Forge",
    kind: "AI fitness coach · side project",
    summary:
      "A training app I designed, built and deployed on my own. Claude writes each user's plan, leaves a note after every workout and adjusts the plan weekly. Weights go up automatically when you earn it.",
    figures: [
      { value: "3", label: "Claude-powered features" },
      { value: "+2.5 kg", label: "automatic weight increases" },
      { value: "Solo", label: "design to deploy" },
    ],
    stack: "React Native · Expo · Rails · Sidekiq · Claude API",
    link: { href: "https://forge-landing-psi.vercel.app/", label: "forge-landing-psi.vercel.app" },
  },
  {
    slug: "bitafrika",
    years: "2026",
    title: "BitAfrika",
    kind: "Marketing site · contract",
    summary: "The public site for a platform where people across Africa buy and sell crypto.",
    figures: [],
    stack: "Next.js · Tailwind CSS",
    link: { href: "https://bitafrika-landing.vercel.app/", label: "bitafrika-landing.vercel.app" },
  },
  {
    slug: "complete-vision",
    years: "2024",
    title: "Complete Vision",
    kind: "Booking platform · client",
    summary: "Apartments, car rentals and guided tours across Ghana, booked in one place.",
    figures: [],
    stack: "React · Vite",
    link: { href: "https://complete-vision-booking-app.vercel.app/", label: "complete-vision-booking-app.vercel.app" },
  },
  {
    slug: "dockerwave",
    years: "2024",
    title: "DockerWave",
    kind: "Docker in the browser · side project",
    summary:
      "A web dashboard to pull, start, stop and inspect Docker containers, and build and push images, without the command line. A Flask API drives the Docker SDK; I later added scripts to provision and deploy it on AWS EC2 behind nginx.",
    figures: [],
    stack: "Python · Flask · Docker SDK · Redis · React",
    link: { href: "https://github.com/wckdnbad/dockerwave", label: "github.com/wckdnbad/dockerwave" },
  },
  {
    slug: "algoviz",
    years: "2024",
    title: "AlgoViz",
    kind: "Algorithm visualizer · my first React project",
    summary:
      "Learn algorithms by watching them run: bubble, selection and insertion sort, and A*, Dijkstra, BFS and DFS finding their way across a grid, animated step by step.",
    figures: [],
    stack: "React · Material UI",
    link: { href: "https://algorithm-visualizer-theta-opal.vercel.app/", label: "algorithm-visualizer-theta-opal.vercel.app" },
  },
];

export default function Work() {
  return (
    <section id="work" className="scroll-mt-24">
      <SectionLabel>Selected work</SectionLabel>
      <ul>
        {PROJECTS.map((p) => (
          <li key={p.slug} className="group border-t py-9 first:border-t-0 first:pt-2 sm:py-12" style={{ borderColor: "var(--line)" }}>
            <div className="grid gap-3 md:grid-cols-[11rem_1fr] md:gap-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] sm:text-xs" style={{ color: "var(--ink-3)" }}>
                {p.years}
              </div>
              <div className="min-w-0">
                <div className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-4 sm:gap-y-1">
                  <h3 className="font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-none tracking-[-0.03em] transition-colors group-hover:text-[var(--signal)]">
                    {p.title}
                  </h3>
                  <span className="text-sm" style={{ color: "var(--ink-2)" }}>
                    {p.kind}
                  </span>
                </div>
                <p className="mt-4 max-w-[62ch] text-[0.975rem] leading-relaxed sm:text-base" style={{ color: "var(--ink-2)" }}>
                  {p.summary}
                </p>
                {p.figures.length > 0 && (
                  <dl className="mt-6 grid max-w-[40rem] grid-cols-3 gap-3 rounded-xl p-4 sm:mt-7 sm:gap-4 sm:rounded-none sm:bg-transparent sm:p-0 max-sm:bg-[var(--paper-2)]">
                    {p.figures.map((f) => (
                      <div key={f.label} className="min-w-0">
                        <dt className="sr-only">{f.label}</dt>
                        <dd className="font-display tabular text-[clamp(1.4rem,3vw,2.1rem)] font-semibold leading-none tracking-[-0.02em]">
                          {f.value}
                        </dd>
                        <div className="mt-1.5 text-xs" style={{ color: "var(--ink-3)" }}>
                          {f.label}
                        </div>
                      </div>
                    ))}
                  </dl>
                )}
                <div className="mt-5 flex flex-col items-start gap-3 font-mono text-xs sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
                  <span className="leading-relaxed" style={{ color: "var(--ink-3)" }}>{p.stack}</span>
                  {p.link && (
                    <a
                      href={p.link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="max-w-full truncate rounded-full border px-3.5 py-2 transition-colors hover:border-[var(--signal)] sm:rounded-none sm:border-0 sm:p-0 sm:underline sm:decoration-[var(--line)] sm:underline-offset-4 sm:hover:decoration-[var(--signal)]"
                      style={{ color: "var(--signal)", borderColor: "var(--line)" }}
                    >
                      {p.link.label} ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]" style={{ color: "var(--ink-3)" }}>
      <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: "var(--signal)" }} />
      {children}
    </div>
  );
}
