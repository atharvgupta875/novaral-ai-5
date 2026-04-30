"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { sendAutoReply, sendContactEmail } from "@/lib/emailjsClient";

type ProjectType = "Website" | "AI Automation";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const fieldsRef = useRef<HTMLDivElement | null>(null);

  const [status, setStatus] = useState<
    | { type: "idle" }
    | { type: "sending" }
    | { type: "success"; message: string }
    | { type: "error"; message: string }
  >({ type: "idle" });

  const [payload, setPayload] = useState({
    name: "",
    email: "",
    projectType: "Website" as ProjectType,
    message: ""
  });

  const canSend = useMemo(() => {
    return (
      payload.name.trim().length >= 2 &&
      payload.email.includes("@") &&
      payload.message.trim().length >= 10
    );
  }, [payload.email, payload.message, payload.name]);

  useEffect(() => {
    const wrap = fieldsRef.current;
    if (!wrap) return;

    const items = Array.from(wrap.querySelectorAll("[data-field]"));
    gsap.fromTo(
      items,
      { autoAlpha: 0, y: 14, filter: "blur(10px)" },
      {
        autoAlpha: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.1
      }
    );
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSend || status.type === "sending") return;

    setStatus({ type: "sending" });

    try {
      await sendContactEmail({
        name: payload.name,
        email: payload.email,
        projectType: payload.projectType,
        message: payload.message
      });

      await sendAutoReply({ name: payload.name, email: payload.email });

      setStatus({
        type: "success",
        message: "Message sent. We’ll respond within 24 hours."
      });

      setPayload({
        name: "",
        email: "",
        projectType: "Website",
        message: ""
      });

      formRef.current?.reset();
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";
      setStatus({ type: "error", message });
    }
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="relative">
      <div ref={fieldsRef} className="grid gap-4">
        <Field
          label="Full Name"
          value={payload.name}
          onChange={(v) => setPayload((p) => ({ ...p, name: v }))}
          autoComplete="name"
          name="name"
          type="text"
          placeholder=" "
        />
        <Field
          label="Email Address"
          value={payload.email}
          onChange={(v) => setPayload((p) => ({ ...p, email: v }))}
          autoComplete="email"
          name="email"
          type="email"
          placeholder=" "
        />

        <div data-field className="relative">
          <label className="mb-2 block text-xs font-medium text-muted">
            Project Type
          </label>
          <div className="relative">
            <select
              className="w-full appearance-none rounded-2xl bg-white/5 px-4 py-4 text-sm text-white ring-1 ring-white/10 outline-none transition focus:ring-[rgba(96,165,250,0.45)]"
              value={payload.projectType}
              onChange={(e) =>
                setPayload((p) => ({
                  ...p,
                  projectType: e.target.value as ProjectType
                }))
              }
            >
              <option className="bg-[#0A0A0F]" value="Website">
                Website
              </option>
              <option className="bg-[#0A0A0F]" value="AI Automation">
                AI Automation
              </option>
            </select>
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
              ▾
            </span>
          </div>
        </div>

        <Field
          label="Message"
          value={payload.message}
          onChange={(v) => setPayload((p) => ({ ...p, message: v }))}
          name="message"
          type="textarea"
          placeholder=" "
        />

        <div data-field className="pt-2">
          <button
            type="submit"
            disabled={!canSend || status.type === "sending"}
            className={[
              "group relative w-full overflow-hidden rounded-2xl bg-brand-gradient px-5 py-4 text-sm font-semibold text-white shadow-[0_18px_65px_rgba(59,130,246,0.35)] ring-1 ring-white/10 transition",
              "hover:shadow-[0_24px_90px_rgba(96,165,250,0.35)] active:scale-[0.99]",
              "disabled:cursor-not-allowed disabled:opacity-60"
            ].join(" ")}
          >
            <span className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_35%)]" />
            <span className="relative">
              {status.type === "sending" ? "Sending…" : "Send Message"}
            </span>
          </button>

          <div className="mt-3 min-h-[1.25rem] text-xs">
            {status.type === "success" ? (
              <div className="text-[rgba(96,165,250,0.95)]">
                {status.message}
              </div>
            ) : status.type === "error" ? (
              <div className="text-[rgba(248,113,113,0.95)]">
                {status.message}
              </div>
            ) : (
              <div className="text-muted">
                By submitting, you agree we may contact you back by email.
              </div>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  name,
  type,
  placeholder,
  autoComplete
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  name: string;
  type: "text" | "email" | "textarea";
  placeholder: string;
  autoComplete?: string;
}) {
  const id = useMemo(() => `${name}-${Math.random().toString(16).slice(2)}`, [name]);

  if (type === "textarea") {
    return (
      <div data-field className="relative">
        <div className="relative">
          <textarea
            id={id}
            name={name}
            rows={5}
            value={value}
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
            className="peer w-full resize-none rounded-2xl bg-white/5 px-4 pb-4 pt-6 text-sm text-white ring-1 ring-white/10 outline-none transition focus:ring-[rgba(96,165,250,0.45)]"
          />
          <label
            htmlFor={id}
            className="pointer-events-none absolute left-4 top-4 origin-left text-xs text-muted transition peer-placeholder-shown:top-5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-muted/70 peer-focus:top-4 peer-focus:text-xs peer-focus:text-[rgba(96,165,250,0.95)]"
          >
            {label}
          </label>
        </div>
      </div>
    );
  }

  return (
    <div data-field className="relative">
      <div className="relative">
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          className="peer w-full rounded-2xl bg-white/5 px-4 pb-4 pt-6 text-sm text-white ring-1 ring-white/10 outline-none transition focus:ring-[rgba(96,165,250,0.45)]"
        />
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-4 top-4 origin-left text-xs text-muted transition peer-placeholder-shown:top-5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-muted/70 peer-focus:top-4 peer-focus:text-xs peer-focus:text-[rgba(96,165,250,0.95)]"
        >
          {label}
        </label>
      </div>
    </div>
  );
}

