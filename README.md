# Wallnut Storeys – Website

Website for **Wallnut Storeys**, an interior design, architecture and turnkey projects studio based in Gurugram, serving Delhi NCR, Agra and Chandigarh.

Built with Next.js 16 (App Router), React 19, Tailwind CSS v4 and Framer Motion.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in SMTP + optional analytics keys
npm run dev                  # http://localhost:3000
```

## Where to edit things

| What | File |
|---|---|
| Business details: email, phone, WhatsApp, hours, cities, social links, key numbers | `src/lib/site.ts` |
| Projects (Ghar / Daftar): text, images, area, location | `src/data/projects.ts` |
| Service pages: copy, inclusions, FAQs, meta titles | `src/data/services.ts` |
| Page titles & descriptions | `export const metadata` at the top of each `src/app/**/page.tsx` |
| Project images | `public/images/projects/` (use lowercase-hyphenated file names) |

Adding a phone / WhatsApp number in `src/lib/site.ts` automatically shows the floating WhatsApp button, click-to-call links and adds the number to structured data.

## Pages

```
/                         Home
/ghar                     Residential projects
/ghar/[slug]              Residential project
/daftar                   Commercial projects
/daftar/[slug]            Commercial project
/services                 Services overview
/services/turnkey-interiors
/services/new-home-interiors
/services/home-renovation
/services/architecture
/about
/contact
/privacy-policy
/terms
/project/[slug]           Legacy URLs, permanently redirected to /ghar or /daftar
```

## SEO built in

- Server-rendered pages with unique title, description, canonical URL, Open Graph and Twitter cards
- `sitemap.xml`, `robots.txt`, web manifest, favicons (`src/app`)
- JSON-LD: InteriorDesigner / LocalBusiness (service-area, no street address), WebSite, BreadcrumbList, Service, FAQPage, CreativeWork (projects), ItemList
- Microsoft Clarity (heatmaps & recordings, ID in `src/components/Analytics.tsx`)
- GA4 (set `NEXT_PUBLIC_GA_ID`) with conversion events: `generate_lead`, `whatsapp_click`
- Google Search Console verification (set `NEXT_PUBLIC_GSC_VERIFICATION`)

## After deploying

1. Add the site to Google Search Console, verify, and submit `https://wallnutstoreys.com/sitemap.xml`.
2. In GA4, mark `generate_lead` and `whatsapp_click` as key events.
3. Link the website from the Google Business Profile and keep name, phone and email identical everywhere.
