import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Magnetic } from "@/components/Magnetic";

export default function HomePage() {
  return (
    <main className="relative z-10">
      <section className="mx-auto max-w-6xl px-4 pt-16 md:pt-24">
        <Reveal>
          <div className="glass shadow-glass relative overflow-hidden rounded-3xl px-6 py-12 md:px-10 md:py-16">
            <div className="pointer-events-none absolute inset-0 opacity-80 bg-[radial-gradient(circle_at_20%_30%,rgba(96,165,250,0.22),transparent_45%),radial-gradient(circle_at_70%_20%,rgba(139,92,246,0.18),transparent_48%)]" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs text-muted ring-1 ring-white/10">
                <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_18px_rgba(96,165,250,0.9)]" />
                Premium global delivery • Secure systems • Transparent process
              </div>

              <h1 className="mt-6 font-[var(--font-poppins)] text-3xl font-semibold tracking-tight md:text-5xl">
                We Build Powerful Digital Solutions for Global Businesses
              </h1>

              <p className="mt-4 max-w-2xl text-base text-muted md:text-lg">
                Web Development <span className="text-white/60">|</span> AI
                Automation. Nexvora Labs designs and engineers intelligent,
                scalable experiences that feel premium — and perform globally.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Magnetic className="inline-flex">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-2xl bg-brand-gradient px-6 py-4 text-sm font-semibold text-white shadow-glow ring-1 ring-white/10 transition hover:shadow-[0_24px_90px_rgba(96,165,250,0.35)]"
                  >
                    Get Started
                  </Link>
                </Magnetic>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center rounded-2xl bg-white/5 px-6 py-4 text-sm font-semibold text-white ring-1 ring-white/10 transition hover:bg-white/10"
                >
                  View Portfolio
                </Link>
              </div>

              <div className="mt-10 grid gap-4 md:grid-cols-3">
                <MiniCard
                  title="Web Development"
                  desc="High-performance sites and web apps with premium UI/UX and world-class engineering."
                />
                <MiniCard
                  title="AI Automation"
                  desc="Automate workflows with intelligent systems that reduce ops load and increase speed."
                />
                <MiniCard
                  title="International-ready"
                  desc="We provide digital services to international clients and accept payments globally."
                />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-14">
        <Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            <Feature
              title="Premium, high-trust execution"
              points={[
                "Clean, secure, production-ready code",
                "Global standards across delivery and documentation",
                "Conversion-focused UX with clarity and speed"
              ]}
            />
            <Feature
              title="Built for payment gateway approval"
              points={[
                "Clear legal pages, business identity, and contact details",
                "Transparent service scope (no marketing services)",
                "Secure form handling and best-practice UX"
              ]}
            />
          </div>
        </Reveal>
      </section>
    </main>
  );
}

function MiniCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
      <div className="text-sm font-semibold">{title}</div>
      <div className="mt-2 text-sm text-muted">{desc}</div>
    </div>
  );
}

function Feature({ title, points }: { title: string; points: string[] }) {
  return (
    <div className="glass shadow-glass rounded-3xl p-6">
      <div className="text-base font-semibold">{title}</div>
      <ul className="mt-4 grid gap-2 text-sm text-muted">
        {points.map((p) => (
          <li key={p} className="flex gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-glow shadow-[0_0_16px_rgba(96,165,250,0.6)]" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

