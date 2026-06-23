# Maddworld Creative Portfolio

A responsive Next.js 14 portfolio site for Maddworld, a creative agency built around the idea that **where ideas win**.

## Run locally

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and configure SMTP credentials to enable the contact form.

## Replacing content

- Logos live in `public/logos/`. The supplied white mark is used in dark mode and the black mark in light mode.
- Portfolio content is intentionally placeholder-only in `data/portfolio.ts`; add real work assets under `public/portfolio/` and update those paths.
- Update the placeholder phone number, social links, and canonical URL before launch.
