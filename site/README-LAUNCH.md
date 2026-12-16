# Woodnest static site (v2, multi-page)

Plain HTML/CSS/JS. No framework, no third-party requests, fonts self-hosted. Serve the folder at the domain root (Vercel, Netlify, Cloudflare Pages all work).
Local test: `cd site && python3 -m http.server 8099`

## Test results (local, headless Chrome)
- axe-core (WCAG 2 A/AA, 2.1, 2.2 AA + best practice): 0 violations on 9 pages at 1440, 768 and 390 px (2026-12-16)
- Lighthouse, mobile, local, noindex on (so SEO shows 69 until launch): perf Home 92, Work 94, Process 97, About 96, Contact 92; accessibility 100 and best practices 100 everywhere; CLS 0
- No horizontal scroll at 390 px; filter, deep-link (#studies), lightbox, keyboard and brief form tested; gallery works with JavaScript off

## Before launch (all marked with dashed copper "to-do" tags on the pages)
1. Replace `https://www.woodnest.example` in canonical/OG/sitemap/robots/JSON-LD with the real domain (search `woodnest.example`).
2. Pages are `noindex` right now. Delete the `<meta name="robots" ...>` tag from every page when the site is ready (there is no build step any more).
3. Founders fill every `.tbc` item: project names and boroughs, quotes with written permission, founders' portrait and story, FAQ answers, company number, address, privacy policy, phone/email, where the brief form sends to.
4. The brief form posts to `/api/enquiry` (see `worker/index.js`) and emails the founders through Resend. Before launch: create a Resend account and verify the sending domain, then set `RESEND_API_KEY` (secret), `ENQUIRY_TO` and `ENQUIRY_FROM` on the Cloudflare Worker (`npx wrangler secret put RESEND_API_KEY`; the other two in the dashboard). Send a test enquiry on the live URL. Until these are set the form shows its fallback message (copy the brief). Run `npm run test:enquiry` after any change to the Worker.
5. Add `FAQPage` JSON-LD only after the founders confirm the FAQ answers.
6. Hide or remove the "To-do markers" button (class `toggle-tbc`) at launch.
7. Only real Woodnest photography goes live. No AI or stock media.
