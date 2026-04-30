import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-24 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="text-sm font-semibold">Nexvora Labs</div>
            <div className="mt-2 text-sm text-muted">
              Building Intelligent Digital Experiences
            </div>
            <div className="mt-4 text-sm text-muted">
              We provide digital services to international clients and accept
              payments globally.
            </div>
          </div>

          <div className="text-sm">
            <div className="font-semibold">Pages</div>
            <div className="mt-3 grid gap-2 text-muted">
              <Link className="hover:text-white" href="/services">
                Services
              </Link>
              <Link className="hover:text-white" href="/about">
                About
              </Link>
              <Link className="hover:text-white" href="/portfolio">
                Portfolio
              </Link>
              <Link className="hover:text-white" href="/contact">
                Contact
              </Link>
              <Link className="hover:text-white" href="/privacy">
                Privacy Policy
              </Link>
              <Link className="hover:text-white" href="/terms">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>

          <div className="text-sm">
            <div className="font-semibold">Contact</div>
            <div className="mt-3 grid gap-2 text-muted">
              <a className="hover:text-white" href="mailto:nexvoralabs05@gmail.com">
                nexvoralabs05@gmail.com
              </a>
              <a className="hover:text-white" href="tel:+919431608318">
                +91 9431608318
              </a>
              <a
                className="hover:text-white"
                href="https://wa.me/919431608318"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 text-xs text-muted/80">
          © {new Date().getFullYear()} Nexvora Labs. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

