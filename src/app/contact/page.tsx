import { ContactForm } from "@/components/ContactForm";
import { ContactThreeBackground } from "@/components/ContactThreeBackground";
import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "Contact — Nexvora Labs",
  description:
    "Get in touch with Nexvora Labs. Premium web development and AI automation for global businesses."
};

export default function ContactPage() {
  return (
    <main className="relative z-10">
      <section className="relative mx-auto max-w-6xl px-4 pt-10 md:pt-14">
        <div className="relative overflow-hidden rounded-3xl ring-1 ring-white/10 shadow-[0_30px_140px_rgba(0,0,0,0.55)]">
          <ContactThreeBackground />

          <div className="relative grid min-h-[72vh] grid-cols-1 gap-6 p-6 md:grid-cols-2 md:gap-10 md:p-10">
            <Reveal>
              <div className="glass shadow-glass relative rounded-3xl p-6 md:p-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs text-muted ring-1 ring-white/10">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_18px_rgba(96,165,250,0.9)]" />
                  Response time: within 24 hours
                </div>

                <h1 className="mt-6 font-[var(--font-poppins)] text-3xl font-semibold tracking-tight md:text-4xl">
                  Get in Touch with Nexvora Labs
                </h1>

                <p className="mt-4 max-w-md text-sm text-muted md:text-base">
                  Have a project in mind? Send us your details and we’ll respond
                  within 24 hours.
                </p>

                <div className="mt-8 grid gap-3 text-sm">
                  <a
                    className="group flex items-center justify-between rounded-2xl bg-white/5 px-4 py-4 ring-1 ring-white/10 transition hover:bg-white/10"
                    href="mailto:nexvoralabs05@gmail.com"
                  >
                    <span>
                      <span className="block text-xs text-muted">Email</span>
                      <span className="font-medium text-white">
                        nexvoralabs05@gmail.com
                      </span>
                    </span>
                    <span className="text-muted transition group-hover:text-white">
                      ↗
                    </span>
                  </a>

                  <a
                    className="group flex items-center justify-between rounded-2xl bg-white/5 px-4 py-4 ring-1 ring-white/10 transition hover:bg-white/10"
                    href="tel:+919431608318"
                  >
                    <span>
                      <span className="block text-xs text-muted">Phone</span>
                      <span className="font-medium text-white">
                        +91 9431608318
                      </span>
                    </span>
                    <span className="text-muted transition group-hover:text-white">
                      ↗
                    </span>
                  </a>

                  <a
                    className="group flex items-center justify-between rounded-2xl bg-white/5 px-4 py-4 ring-1 ring-white/10 transition hover:bg-white/10"
                    href="https://wa.me/919431608318"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>
                      <span className="block text-xs text-muted">WhatsApp</span>
                      <span className="font-medium text-white">
                        Message us instantly
                      </span>
                    </span>
                    <span className="text-muted transition group-hover:text-white">
                      ↗
                    </span>
                  </a>
                </div>

                <p className="mt-6 text-sm text-muted">
                  For project inquiries, email us. For urgent communication,
                  call or WhatsApp.
                </p>

                <div className="mt-8 rounded-2xl bg-[linear-gradient(135deg,rgba(59,130,246,0.18),rgba(139,92,246,0.14))] p-5 ring-1 ring-white/10">
                  <div className="text-sm font-semibold">Global-ready</div>
                  <div className="mt-2 text-sm text-muted">
                    We provide digital services to international clients and
                    accept payments globally.
                  </div>
                </div>

                <div className="mt-8 grid gap-2 text-xs text-muted">
                  <div className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-glow shadow-[0_0_16px_rgba(96,165,250,0.6)]" />
                    Transparent process and clear deliverables
                  </div>
                  <div className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-glow shadow-[0_0_16px_rgba(96,165,250,0.6)]" />
                    Secure systems, global standards, premium UI/UX
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="glass shadow-glass relative rounded-3xl p-6 md:p-8">
                <div className="mb-6">
                  <div className="text-sm font-semibold">
                    Tell us what you’re building
                  </div>
                  <div className="mt-2 text-sm text-muted">
                    Web Development or AI Automation — we’ll reply with next
                    steps and a crisp timeline.
                  </div>
                </div>

                <ContactForm />

                <div className="mt-6 text-xs text-muted">
                  Prefer email? Write to{" "}
                  <a className="text-white hover:underline" href="mailto:nexvoralabs05@gmail.com">
                    nexvoralabs05@gmail.com
                  </a>
                  .
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}

