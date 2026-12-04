# Geter Mayi · Personal website

Personal portfolio for Geter Mayi (Itanagar, Arunachal Pradesh).
Next.js 15 (App Router) · TypeScript (strict) · Tailwind CSS v4 · Resend · Framer Motion (menu & carousel only).

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
npm run lint
```

---

## 1. Editing content

**Every word, link and image path lives in `src/content/site.ts`.** You never need to touch a component.

| What | Where in `site.ts` |
|---|---|
| Email, phone, WhatsApp, Instagram, LinkedIn, domain | top of `site` |
| Portrait photo | `portrait` |
| "Taking on a couple of new projects" line | `availability` |
| Hero headline (words with `em: true` use the italic serif) | `hero` |
| "Recently worked with" names | `clients` |
| Hello hook, rotating words, growth engine | `hello` |
| What I build (7 services, scroll-driven 3D stage) | `services` |
| Toolkit (skills in 3 disciplines + marquee) | `toolkit` |
| How we'd work together | `approach` |
| About text, belief line, values | `about` |
| FAQ | `faqs` |
| Contact page & form options | `contact` |
| Footer headline | `footer` |
| Projects (cards + `/work/[slug]` pages) | `caseStudies` |
| Testimonials | `testimonials` |

In headings, wrap a word in `*asterisks*` to set it in the italic serif, e.g. `"Recent *work*"`.

**Images:** put files in `public/images/`, then set the path, e.g. `image: "/images/lynn-luxe-cover.webp"`.
An empty string `""` shows a soft tinted placeholder. Suggested sizes: portrait 1200×1500,
project covers 2000×1400, gallery 1200×1500.

**Adding a project:** copy one object in `caseStudies` and give it a new `slug`. The card, page and
sitemap entry are created automatically.

---

## 2. Environment variables

Set these in `.env.local` locally and in **Vercel → Project → Settings → Environment Variables**.

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | API key from resend.com |
| `CONTACT_TO_EMAIL` | Inbox for form messages (e.g. mayigeter@gmail.com) |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend |
| `NEXT_PUBLIC_SITE_URL` | Final domain, e.g. `https://getermayi.com` |

Without the Resend keys, the form shows a friendly error in production and logs the reason on the server.
In `npm run dev` it pretends to send so you can test it.

---

## 3. ✅ Before launch

Search `site.ts` for `TODO`:

- [ ] `portrait`: a good photo of you
- [ ] `linkedin` (the icon appears in the footer once set)
- [ ] `url` / `NEXT_PUBLIC_SITE_URL`: final domain
- [ ] Each project: `image` (cover) and `gallery[].image`
- [ ] Project 2: confirm the clinic names, and that they're happy to be shown
- [ ] Project `metrics`: real numbers only. Anything containing `XX` is hidden on the live site automatically
- [ ] `testimonials` and each project `testimonial`: real quotes with permission, then set `placeholder: false`
      (placeholders are hidden on the live site; the testimonial section appears once a real one exists)
- [ ] Written OK from every client named on the site

---

## 4. Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com → **Add New Project** → import the repo.
3. Add the environment variables from section 2.
4. Deploy, then add your domain under **Settings → Domains**.
5. Submit `https://<domain>/sitemap.xml` in Google Search Console.

---

## 5. What's built in

**Pages:** `/` (home), `/work`, `/work/[slug]`, `/about`, `/contact`, custom 404.

**Contact:** email (click to copy), WhatsApp, call and Instagram live only in the footer. There are no
floating buttons or pop-ups. `/contact` adds a short form.

**Motion & 3D**
- Hero: a 3D dot-globe drawn on `<canvas>` that rotates and leans toward the cursor, with floating status chips.
  It starts after the page has loaded and pauses when off-screen.
- Headline words rise in; section headings slide up from a mask; a big paragraph lights up word by word as you scroll.
- Hello: rotating headline words, a scroll-lit line and a "growth engine" panel with a light travelling through it.
- What I build: text scrolls on the left while a sticky 3D stage swaps between CSS 3D objects (agent network,
  dashboard, app phone, browser, target rings, cube, reel phone). Off-screen objects are paused.
- Toolkit: three tilting discipline cards with 3D orbs, under a slow marquee.
- Smooth wheel scrolling (Lenis, desktop only), a soft cursor ring, a 3D dot-wave in the footer,
  a reading-progress line, magnetic button and underline-draw links.
- Everything respects `prefers-reduced-motion` (simple fades, no movement).

Most motion uses CSS + IntersectionObserver/canvas, with no animation library in the first load.
Framer Motion powers only the mobile menu and testimonial carousel, which load when needed.

**Security:** server-side zod validation, honeypot, 3-second minimum time-to-submit, per-IP rate limit
(5 per 10 minutes; in-memory, so swap for Upstash in production as described in `src/lib/rate-limit.ts`),
HTML-escaped emails, and CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy and Permissions-Policy headers.

**SEO:** per-page metadata, Open Graph image, favicon, manifest, sitemap, robots, canonical URLs, `Person` JSON-LD.

**Notes**
- Avoid the rupee symbol in visible copy: it loads an extra ~84 KB font file. Use "Rs".
- Lighthouse (mobile, local production build): Accessibility, Best Practices and SEO 100 on every page;
  Performance 95–96 on inner pages and ~94 on the home page (the richer hero). Re-check on the live URL.
