# Hulyo Trese — Photography & Videography

A production-ready Next.js 15 (App Router) website for **Hulyo Trese**, a Davao-based photo & video studio specializing in weddings, engagements, and events.

Built with TypeScript, Tailwind CSS, SSR, the Metadata API, and JSON-LD structured data for SEO.

---

## Folder structure

```
website/
├── app/
│   ├── layout.tsx              Root layout: navbar, footer, fonts, global metadata
│   ├── page.tsx                Home (hero, featured works, services, testimonials, CTA)
│   ├── globals.css             Tailwind base + cinematic theme tokens
│   ├── not-found.tsx           Branded 404
│   ├── sitemap.ts              Dynamic sitemap.xml
│   ├── robots.ts               robots.txt
│   ├── about/page.tsx          Brand story, approach, team
│   ├── services/page.tsx       Wedding / Engagement / Event packages + process
│   ├── portfolio/page.tsx      Filterable grid + lightbox
│   ├── contact/page.tsx        Contact form + studio info
│   └── api/contact/route.ts    Contact form submission endpoint
├── components/
│   ├── Navbar.tsx              Sticky, transparent → solid on scroll, mobile drawer
│   ├── Footer.tsx              Sitemap, contact, socials, CTA
│   ├── Hero.tsx                Full-bleed cinematic hero
│   ├── FeaturedWorks.tsx       Asymmetric mosaic preview
│   ├── ServicesOverview.tsx    Three service cards
│   ├── Testimonials.tsx        Quote cards
│   ├── CTASection.tsx          Reusable conversion block
│   ├── PortfolioGrid.tsx       Filter + grid (client) wired to Lightbox
│   ├── Lightbox.tsx            Keyboard-navigable modal viewer
│   ├── ContactForm.tsx         Validated client form → /api/contact
│   ├── PageHeader.tsx          Reusable hero for inner pages
│   ├── SectionHeading.tsx      Eyebrow + display title + lede
│   ├── Container.tsx           Width + horizontal padding
│   ├── Button.tsx              Solid / outline / ghost · light / dark
│   ├── Reveal.tsx              Scroll-triggered fade-up wrapper
│   └── JsonLd.tsx              Renders structured data <script>
├── lib/
│   ├── site.ts                 Brand config (name, urls, navigation)
│   ├── services.ts             Service packages
│   ├── portfolio.ts            Portfolio items (mosaic spans)
│   ├── testimonials.ts         Client quotes
│   └── seo.ts                  pageMetadata() + JSON-LD helpers
├── public/                     Static assets (favicon, OG image overrides)
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── postcss.config.js
├── package.json
└── .env.example
```

---

## Run locally

Requirements: **Node 18.18+ (20+ recommended)** and **npm**.

```bash
cd website
cp .env.example .env.local      # adjust SITE_URL, FB_URL if needed
npm install
npm run dev                      # http://localhost:3000
```

Other scripts:

| Script             | What it does                              |
| ------------------ | ----------------------------------------- |
| `npm run dev`      | Dev server with hot reload                |
| `npm run build`    | Production build (SSR + static optimize)  |
| `npm run start`    | Run the production build                  |
| `npm run typecheck`| TypeScript check, no emit                 |
| `npm run lint`     | Next/ESLint check                         |

---

## SEO features

- Per-page `Metadata` exports (titles ≤ 60 chars, descriptions ≤ 160 chars).
- `metadataBase` set from `NEXT_PUBLIC_SITE_URL` for canonical + OG resolution.
- Open Graph + Twitter card tags on every page.
- `app/sitemap.ts` and `app/robots.ts` generate `/sitemap.xml` and `/robots.txt`.
- JSON-LD structured data:
  - `LocalBusiness` / `ProfessionalService` (root layout, every page).
  - `Service` + `OfferCatalog` (services page).
  - `ImageGallery` (portfolio page).
  - `BreadcrumbList` on every inner page.
- Semantic HTML: `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, ARIA labels.
- `next/image` with AVIF/WebP, `priority` for hero, `loading="lazy"` for grids.
- Target keywords baked into copy: *wedding photographer Philippines*, *event videographer Mindanao*, *affordable photo video services*.

---

## Customizing brand content

| Edit this file              | To change…                                  |
| --------------------------- | ------------------------------------------- |
| `lib/site.ts`               | Brand name, URL, contact, service area      |
| `lib/services.ts`           | Packages, inclusions, taglines              |
| `lib/portfolio.ts`          | Portfolio images, alt text, mosaic layout   |
| `lib/testimonials.ts`       | Client quotes                               |
| `app/layout.tsx`            | Global metadata template, fonts, theme     |

Replace the Unsplash sample images with your own assets in `public/` (or any remote host added to `next.config.mjs > images.remotePatterns`).

---

## Contact form

`POST /api/contact` validates the payload server-side and currently logs the inquiry. To wire up real delivery, swap the body of `app/api/contact/route.ts` with one of:

- **Resend / Postmark / SendGrid** — `await client.emails.send(...)`
- **Webhook** — `await fetch(process.env.WEBHOOK_URL, ...)`
- **CRM** — HubSpot / Notion / Airtable API call

---

## Deploy

The site is Vercel-ready:

```bash
vercel
```

Or any Node host that supports Next 15 (Render, Fly.io, AWS Amplify, self-hosted Docker). Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_FB_URL` in your env.
