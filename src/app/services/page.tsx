import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "Services — Nexvora Labs",
  description: "Web Development and AI Automation for global businesses."
};

const services = [
  {
    title: "Web Development",
    desc: "Premium websites and web applications engineered for speed, security, and conversion — with Apple/Stripe-grade UI polish.",
    benefits: [
      "High-performance Next.js builds with clean architecture",
      "Luxury UI/UX with glassmorphism, glow, and modern motion",
      "International-ready quality for trust and payment approvals"
    ],
    useCases: [
      "Business websites & premium brand presence",
      "High-converting landing pages",
      "Web apps for internal tools and client portals"
    ],
    cta: "Start a Web Project",
    href: "/contact"
  },
  {
    title: "AI Automation",
    desc: "Intelligent workflow automation that removes manual work, improves speed, and increases accuracy across operations.",
    benefits: [
      "Automation that’s reliable, secure, and maintainable",
      "Clear documentation and transparent implementation",
      "Optimized systems designed for scale"
    ],
    useCases: [
      "Lead intake → routing → CRM updates",
      "Support and ops workflow automation",
      "Data processing and reporting pipelines"
    ],
    cta: "Automate a Workflow",
    href: "/contact"
  }
];

export default function ServicesPage() {
  return (
    <main className="relative z-10">
      <section className="mx-auto max-w-6xl px-4 pt-14">
        <Reveal>
          <div className="glass shadow-glass rounded-3xl p-8 md:p-10">
            <h1 className="font-[var(--font-poppins)] text-3xl font-semibold tracking-tight md:text-4xl">
              Services
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-muted md:text-base">
              Nexvora Labs delivers premium engineering and intelligent systems
              for global businesses. Clear scope. High trust. No clutter.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6">
          {services.map((s, idx) => (
            <Reveal key={s.title} delay={0.06 * idx}>
              <div className="glass shadow-glass rounded-3xl p-8 md:p-10">
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="inline-flex rounded-full bg-white/5 px-4 py-2 text-xs text-muted ring-1 ring-white/10">
                      Premium Delivery
                    </div>
                    <h2 className="mt-5 text-2xl font-semibold tracking-tight">
                      {s.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm text-muted md:text-base">
                      {s.desc}
                    </p>
                  </div>

                  <Link
                    href={s.href}
                    className="inline-flex h-fit items-center justify-center rounded-2xl bg-brand-gradient px-6 py-4 text-sm font-semibold text-white shadow-glow ring-1 ring-white/10 transition hover:shadow-[0_24px_90px_rgba(96,165,250,0.35)]"
                  >
                    {s.cta}
                  </Link>
                </div>

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                    <div className="text-sm font-semibold">Benefits</div>
                    <ul className="mt-4 grid gap-2 text-sm text-muted">
                      {s.benefits.map((b) => (
                        <li key={b} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-glow shadow-[0_0_16px_rgba(96,165,250,0.6)]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                    <div className="text-sm font-semibold">Use cases</div>
                    <ul className="mt-4 grid gap-2 text-sm text-muted">
                      {s.useCases.map((u) => (
                        <li key={u} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[rgba(139,92,246,0.95)] shadow-[0_0_16px_rgba(139,92,246,0.45)]" />
                          <span>{u}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}

