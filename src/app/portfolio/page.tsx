import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "Portfolio — Nexvora Labs",
  description: "Selected work from Nexvora Labs."
};

const projects = [
  {
    title: "Business Website Project",
    type: "Web Development",
    impact: [
      "Premium brand presence with high-trust UI",
      "Performance-first build for global users",
      "Clear structure designed for conversion"
    ]
  },
  {
    title: "Landing Page",
    type: "Web Development",
    impact: [
      "High-converting layout with clean motion",
      "Fast load time and premium visual hierarchy",
      "Trust-ready content and compliance sections"
    ]
  },
  {
    title: "AI Automation System",
    type: "AI Automation",
    impact: [
      "Reduced manual operations and response time",
      "Automated routing and structured data handling",
      "Maintainable system design with clear docs"
    ]
  }
];

export default function PortfolioPage() {
  return (
    <main className="relative z-10">
      <section className="mx-auto max-w-6xl px-4 pt-14">
        <Reveal>
          <div className="glass shadow-glass rounded-3xl p-8 md:p-10">
            <h1 className="font-[var(--font-poppins)] text-3xl font-semibold tracking-tight md:text-4xl">
              Portfolio
            </h1>
            <p className="mt-3 max-w-3xl text-sm text-muted md:text-base">
              A curated look at the type of premium work Nexvora Labs delivers:
              clean UX, reliable engineering, and intelligent automation built
              for global businesses.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {projects.map((p, idx) => (
            <Reveal key={p.title} delay={0.06 * idx}>
              <div className="glass shadow-glass group rounded-3xl p-7 transition hover:shadow-[0_28px_120px_rgba(59,130,246,0.18)]">
                <div className="inline-flex rounded-full bg-white/5 px-3 py-1.5 text-xs text-muted ring-1 ring-white/10">
                  {p.type}
                </div>
                <div className="mt-4 text-lg font-semibold tracking-tight">
                  {p.title}
                </div>
                <ul className="mt-4 grid gap-2 text-sm text-muted">
                  {p.impact.map((i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_18px_rgba(96,165,250,0.7)]" />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}

