"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Magnetic({
  children,
  strength = 0.22,
  className
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const mx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const my = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      gsap.to(el, {
        x: mx * r.width * strength,
        y: my * r.height * strength,
        duration: 0.35,
        ease: "power3.out"
      });
    };

    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.45, ease: "power3.out" });
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [strength]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

