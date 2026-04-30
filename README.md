Nexvora Labs — Website

Premium, high-end 3D animated website built with Next.js, Tailwind CSS, Three.js, GSAP, Lenis, and EmailJS.

## Run locally

1. Install dependencies

```bash
npm install
```

2. Create `.env.local` from `.env.example` and fill values.

3. Start dev server

```bash
npm run dev
```

## EmailJS setup (Contact form + Auto reply)

Create an EmailJS account and configure:

- **Email Service**: connect your email provider.
- **Template 1 (Contact)**: sends to `nexvoralabs05@gmail.com`.
- **Template 2 (Auto reply)**: sends confirmation to the user.

Environment variables (`.env.local`):

- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
- `NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID`
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`

### Suggested template variables

**Contact template** should accept:

- `name`
- `email`
- `projectType`
- `message`

**Auto reply template** should accept:

- `name`
- `email`

### Auto reply copy (EmailJS template)

Subject:
`Thank you for contacting Nexvora Labs`

Body:
`Hi {{name}},`
`Thank you for reaching out to Nexvora Labs. We have received your message and will get back to you within 24 hours.`
`Best regards,`
`Nexvora Labs Team`

