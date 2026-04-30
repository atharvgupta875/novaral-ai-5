"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export function FloatingContactButton() {
  const ref = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 10, scale: 0.98 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out" }
    );
  }, []);

  return (
    <Link
      ref={ref}
      href="/contact"
      aria-label="Contact Nexvora Labs"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-2xl bg-[linear-gradient(135deg,rgba(59,130,246,0.92),rgba(139,92,246,0.88))] px-4 py-3 text-sm font-medium text-white shadow-[0_18px_65px_rgba(59,130,246,0.35)] ring-1 ring-white/10 transition hover:scale-[1.02]"
    >
      <span className="inline-block h-2.5 w-2.5 rounded-full bg-white/90 shadow-[0_0_22px_rgba(255,255,255,0.45)]" />
      Contact
    </Link>
  );
}

