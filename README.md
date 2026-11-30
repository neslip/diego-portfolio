# diego · portfolio

Personal portfolio and CV of Diego Martín Benítez, in Spanish and English, with
a dark theme. Built with Next.js (App Router), TypeScript and Tailwind CSS, and
deployed on Vercel.

## Structure

```
src/proxy.ts                    Redirects / to /es or /en (cookie, then Accept-Language)
src/app/[locale]/layout.tsx     Root layout per language, metadata, hreflang, Open Graph
src/app/[locale]/page.tsx       Single page composed of sections
src/app/[locale]/opengraph-image.tsx  Generated social preview image
src/app/sitemap.ts, robots.ts   SEO routes
src/content/es.ts, en.ts        All copy, typed by src/content/types.ts
src/content/profile.ts          Name, email and profile links
src/components/sections/        Hero, Summary, Stack, Cases, Success case, Open source, Experience, Contact
public/cv/                      Downloadable CV PDFs
```

To change any text, edit `src/content/es.ts` and `src/content/en.ts`. The
`Dictionary` type makes the build fail if one language is missing a field.

## Local development

Requires Node.js 20+ and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000 (redirects to /es or /en)
pnpm lint
pnpm build
```

## Analytics

The site loads Google Analytics 4 (measurement ID `G-1ABCDEF2GH`) through
`@next/third-parties`. It is rendered only in production builds
(`analyticsEnabled` in [`src/lib/analytics.ts`](src/lib/analytics.ts)), so
local development does not send visits. To change the property, edit
`GA_MEASUREMENT_ID` in that file.

## CV download

Put the PDFs in `public/cv/` with these exact names:

- `public/cv/diego-martin-benitez-cv-es.pdf`
- `public/cv/diego-martin-benitez-cv-en.pdf`

The "Download CV" buttons only render when the file for that language exists
at build time. Do not publish a version that includes phone numbers or
references.

## Deploy to Vercel

1. Push this folder to a GitHub repository (for example `neslip/diego`).
2. In Vercel, choose **Add New → Project**, import the repository and keep the
   defaults: Vercel detects Next.js and pnpm automatically.
3. Deploy. Every push to `main` deploys to production and every pull request
   gets a preview URL.
4. Optional, custom domain: **Project → Settings → Domains**, add the domain
   and create the DNS records Vercel shows.
5. Optional: set `NEXT_PUBLIC_SITE_URL` (for example `https://diegobenitez.dev`)
   in **Project → Settings → Environment Variables** so canonical URLs, the
   sitemap and Open Graph use the custom domain. Without it, the site uses
   Vercel's production URL (`VERCEL_PROJECT_PRODUCTION_URL`).

A personal, non-commercial portfolio fits Vercel's free Hobby plan.
