# Aman Verma — Portfolio

A production-ready, SEO-optimized portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Before you deploy — checklist

1. **Update `lib/data.ts`**
   Every piece of content on the site (name, projects, skills, experience, links) lives in this one file. Update `site.email`, `site.github`, and `site.linkedin` with your real links.

2. **Set your real domain**
   In `lib/data.ts`, `site.url` is set to `https://amanverma.com.np`. Update it if the domain changes — it feeds every SEO tag (canonical URL, Open Graph, sitemap, robots.txt).

3. **Add a social preview image**
   Create a 1200×630px image and save it as `public/og-image.png`. This is what shows up when the site is shared on Twitter/X, LinkedIn, WhatsApp, etc. Without it, shares will just show a blank preview.

4. **Verify with Google Search Console**
   Add and verify your domain, then submit `https://amanverma.com.np/sitemap.xml`.

5. **Environment**
   No environment variables are required for the base site. If you wire up a real contact form (e.g. Resend, Formspree) or analytics later, add a `.env.local` file (already gitignored).

## What's already built in for SEO

- **Metadata API** (`app/layout.tsx`) — title templates, meta description, keywords, canonical URL, Open Graph, and Twitter Card tags.
- **JSON-LD structured data** — `Person` and `WebSite` schema so search engines understand who you are and can show rich results.
- **`app/sitemap.ts`** — auto-generated `sitemap.xml`.
- **`app/robots.ts`** — auto-generated `robots.txt`, pointing crawlers to the sitemap.
- **`app/manifest.ts`** — web app manifest for installability and correct theme color in browser chrome.
- **Semantic HTML** — proper heading hierarchy (`h1` → `h2` → `h3`), landmark elements (`header`, `main`, `footer`), and descriptive `alt`/`aria-label` text.
- **Performance** — `next/font` for zero-layout-shift font loading, `next/image`-ready structure, compressed responses, and security headers in `next.config.mjs`.
- **Accessibility** — visible focus states, `prefers-reduced-motion` support, sufficient color contrast in both themes.
- **Dark/light mode** — persisted via `next-themes`, no flash on load.
- **Custom 404 page** (`app/not-found.tsx`).

## Deployment (Vercel — recommended)

1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Next.js — no config needed.
4. Point your domain (`amanverma.com.np`) at the Vercel project in the Domains tab.

## Deployment (self-hosted VPS)

```bash
npm run build
npm run start   # serves on port 3000 — put Nginx in front of it
```

A minimal Nginx reverse-proxy config:

```nginx
server {
  listen 80;
  server_name amanverma.com.np;

  location / {
    proxy_pass http://localhost:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
  }
}
```

Then run it under a process manager (PM2 or a systemd service) so it survives reboots, and add HTTPS with Certbot.

## Project structure

```
app/
  layout.tsx      → root layout, metadata, JSON-LD, fonts
  page.tsx         → homepage, assembles all sections
  globals.css       → design tokens & base styles
  robots.ts         → robots.txt
  sitemap.ts        → sitemap.xml
  manifest.ts        → PWA manifest
  not-found.tsx        → custom 404
components/
  Header.tsx, Hero.tsx, About.tsx, Skills.tsx, TechStack.tsx,
  Experience.tsx, Projects.tsx, ProjectCard.tsx, Services.tsx,
  Contact.tsx, Footer.tsx, ThemeProvider.tsx
lib/
  data.ts           → all content — edit this file to update the site
```

## Extending it

- **Blog**: add `app/blog/[slug]/page.tsx` with MDX — the nav and footer already reference a future-ready blog slot.
- **Case study pages**: give each project in `lib/data.ts` its own route at `app/projects/[slug]/page.tsx` using the existing `Project` type.
- **Contact form**: swap the `mailto:` link in `components/Contact.tsx` for a real form wired to Resend or Formspree.
- **GitHub stats**: add a widget in `components/Experience.tsx` or a new section using the GitHub REST API.
