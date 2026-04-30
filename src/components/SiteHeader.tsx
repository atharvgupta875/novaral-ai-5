"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" }
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 pt-4">
        <div className="glass shadow-glass rounded-2xl px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="group flex items-center gap-2">
              <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(135deg,rgba(59,130,246,0.25),rgba(139,92,246,0.18))] ring-1 ring-white/10 shadow-glow">
                <span className="h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_28px_rgba(96,165,250,0.7)]" />
              </span>
              <div className="leading-tight">
                <div className="font-semibold tracking-tight">Nexvora Labs</div>
                <div className="text-xs text-muted">
                  Building Intelligent Digital Experiences
                </div>
              </div>
            </Link>

            <nav className="hidden items-center gap-1 md:flex">
              {nav.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={[
                      "rounded-xl px-3 py-2 text-sm transition",
                      active
                        ? "bg-white/5 text-white ring-1 ring-white/10"
                        : "text-muted hover:text-white hover:bg-white/5"
                    ].join(" ")}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/contact"
                className="relative overflow-hidden rounded-xl bg-brand-gradient px-4 py-2 text-sm font-medium text-white shadow-glow ring-1 ring-white/10 transition hover:shadow-[0_20px_70px_rgba(59,130,246,0.35)]"
              >
                Book a Call
                <span className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

