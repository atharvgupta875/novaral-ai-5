import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "Terms & Conditions — Nexvora Labs",
  description: "Terms & Conditions for Nexvora Labs services."
};

export default function TermsPage() {
  return (
    <main className="relative z-10">
      <section className="mx-auto max-w-4xl px-4 pt-14">
        <Reveal>
          <div className="glass shadow-glass rounded-3xl p-8 md:p-10">
            <h1 className="font-[var(--font-poppins)] text-3xl font-semibold tracking-tight md:text-4xl">
              Terms &amp; Conditions
            </h1>
            <p className="mt-4 text-sm text-muted md:text-base">
              These terms apply to service-based engagements with Nexvora Labs.
            </p>

            <div className="mt-8 grid gap-6 text-sm text-muted">
              <section>
                <div className="text-white font-semibold">Service-based agreement</div>
                <p className="mt-2">
                  Nexvora Labs provides digital services such as Web Development
                  and AI Automation. The scope, timelines, and deliverables will
                  be defined in a written proposal or agreement before work
                  begins.
                </p>
              </section>

              <section>
                <div className="text-white font-semibold">Payments</div>
                <p className="mt-2">
                  Payments are required as agreed in the proposal or invoice.
                  Unless otherwise stated in writing, payments are non-refundable.
                </p>
              </section>

              <section>
                <div className="text-white font-semibold">Client responsibilities</div>
                <p className="mt-2">
                  Clients are responsible for providing required information,
                  content, and timely feedback needed to complete the project.
                </p>
              </section>

              <section>
                <div className="text-white font-semibold">Limitation of liability</div>
                <p className="mt-2">
                  Nexvora Labs is not liable for indirect damages. Any liability
                  is limited to the amount paid for the specific service, to the
                  maximum extent permitted by law.
                </p>
              </section>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

