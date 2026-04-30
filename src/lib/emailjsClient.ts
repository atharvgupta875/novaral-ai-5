import emailjs from "@emailjs/browser";

function env(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing environment variable: ${name}`);
  return v;
}

export type ContactPayload = {
  name: string;
  email: string;
  projectType: "Website" | "AI Automation";
  message: string;
};

export async function sendContactEmail(payload: ContactPayload) {
  const serviceId = env("NEXT_PUBLIC_EMAILJS_SERVICE_ID");
  const templateId = env("NEXT_PUBLIC_EMAILJS_TEMPLATE_ID");
  const publicKey = env("NEXT_PUBLIC_EMAILJS_PUBLIC_KEY");

  await emailjs.send(serviceId, templateId, payload, { publicKey });
}

export async function sendAutoReply(payload: Pick<ContactPayload, "name" | "email">) {
  const serviceId = env("NEXT_PUBLIC_EMAILJS_SERVICE_ID");
  const templateId = env("NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID");
  const publicKey = env("NEXT_PUBLIC_EMAILJS_PUBLIC_KEY");

  await emailjs.send(
    serviceId,
    templateId,
    { name: payload.name, email: payload.email },
    { publicKey }
  );
}

