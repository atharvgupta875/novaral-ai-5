import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "About — Nexvora Labs",
  description: "About Nexvora Labs, a premium global digital agency."
};

export default function AboutPage() {
  return (
    <main className="relative z-10">
      <section className="mx-auto max-w-6xl px-4 pt-14">
        <Reveal>
          <div className="glass shadow-glass rounded-3xl p-8 md:p-10">
            <h1 className="font-[var(--font-poppins)] text-3xl font-semibold tracking-tight md:text-4xl">
              About Nexvora Labs
            </h1>
            <p className="mt-3 max-w-3xl text-sm text-muted md:text-base">
              Nexvora Labs is a global digital agency focused on building
              intelligent, premium digital experiences — engineered for scale,
              performance, and trust across international markets.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <Reveal>
            <Card
              title="Mission"
              desc="Deliver scalable, intelligent solutions that help businesses move faster with confidence."
            />
          </Reveal>
          <Reveal delay={0.06}>
            <Card
              title="Vision"
              desc="Empower businesses worldwide with premium digital experiences and reliable automation."
            />
          </Reveal>
          <Reveal delay={0.12}>
            <Card
              title="What we value"
              desc="Clarity, security, clean execution, and a premium standard in every detail."
            />
          </Reveal>
        </div>

        <div className="mt-8">
          <Reveal>
            <div className="glass shadow-glass rounded-3xl p-8 md:p-10">
              <h2 className="text-2xl font-semibold tracking-tight">
                Why trust Nexvora Labs
              </h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <Trust
                  title="Transparent process"
                  desc="Clear scope, milestones, and delivery — no ambiguity, no surprises."
                />
                <Trust
                  title="Secure systems"
                  desc="Modern engineering practices with attention to reliability, privacy, and safety."
                />
                <Trust
                  title="Global standards"
                  desc="Premium output designed to impress international clients and partners."
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

function Card({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="glass shadow-glass rounded-3xl p-7">
      <div className="text-sm font-semibold">{title}</div>
      <div className="mt-2 text-sm text-muted">{desc}</div>
    </div>
  );
}

function Trust({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
      <div className="text-sm font-semibold">{title}</div>
      <div className="mt-2 text-sm text-muted">{desc}</div>
    </div>
  );
}

