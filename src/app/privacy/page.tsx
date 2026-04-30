import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "Privacy Policy — Nexvora Labs",
  description: "Privacy Policy for Nexvora Labs."
};

export default function PrivacyPage() {
  return (
    <main className="relative z-10">
      <section className="mx-auto max-w-4xl px-4 pt-14">
        <Reveal>
          <div className="glass shadow-glass rounded-3xl p-8 md:p-10">
            <h1 className="font-[var(--font-poppins)] text-3xl font-semibold tracking-tight md:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-4 text-sm text-muted md:text-base">
              Nexvora Labs respects your privacy. This policy explains what
              information we collect and how we use it.
            </p>

            <div className="mt-8 grid gap-6 text-sm text-muted">
              <section>
                <div className="text-white font-semibold">Information we collect</div>
                <p className="mt-2">
                  When you submit our contact form, we may collect your name,
                  email address, project type, and message content.
                </p>
              </section>

              <section>
                <div className="text-white font-semibold">How we use your data</div>
                <p className="mt-2">
                  We use your information only to respond to inquiries, discuss
                  potential projects, and provide requested services.
                </p>
              </section>

              <section>
                <div className="text-white font-semibold">Data protection</div>
                <p className="mt-2">
                  We take reasonable measures to protect user data and restrict
                  access to authorized personnel and service providers.
                </p>
              </section>

              <section>
                <div className="text-white font-semibold">No sale of personal data</div>
                <p className="mt-2">
                  Nexvora Labs does not sell your personal data.
                </p>
              </section>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

