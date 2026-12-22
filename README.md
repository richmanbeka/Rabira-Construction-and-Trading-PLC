This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Website content management

The website's editable content is stored in the Sanity `production` dataset for project `vo9lutw5`. The dataset is public-read so the website can display published content without exposing an API token; Sanity Studio requires an authorized Sanity account to make changes.

Run the Next.js website and Sanity Studio in separate terminals:

```bash
npm run dev
npm run studio
```

Open [http://localhost:3333](http://localhost:3333), sign in to Sanity, select **Website content**, create the document if it does not exist, and publish it. Its initial values contain the current projects, founder profiles, company contact links, and homepage copy. Uploaded images replace the existing site photos when the document is published.

For a deployed site, host the Studio and set `NEXT_PUBLIC_SANITY_STUDIO_URL` to its URL in the website deployment environment. The site reads published Sanity changes live; no API token is needed in the frontend.

## Consultation form email delivery

The consultation form sends requests through a server-side Resend endpoint. Configure these server-only environment variables locally and in the deployment environment:

- `RESEND_API_KEY` — Resend API key. Never expose it with a `NEXT_PUBLIC_` prefix.
- `RESEND_FROM_EMAIL` — sender address verified with Resend.
- `CONTACT_EMAIL_TO` — optional recipient override; if unset, the published company email in Sanity is used.

The email must be sent from a sender/domain verified with Resend. Without these settings, the form displays a configuration error instead of pretending the message was sent.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
