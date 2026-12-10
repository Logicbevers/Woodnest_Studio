# Woodnest static site (v2, multi-page)

Plain HTML/CSS/JS. No framework, no third-party requests, fonts self-hosted. Serve the folder at the domain root (Vercel, Netlify, Cloudflare Pages all work).
Local test: `cd site && python3 -m http.server 8099`

## Test results (local, headless Chrome)
- axe-core (WCAG 2 A/AA + best practice): 0 violations on all 5 pages
- Lighthouse, launch mode: Home 94 perf / 100 a11y / 100 best-practice / 100 SEO; Work 100 / 100 / 100 / 100
- No horizontal scroll at 390 px; filter, deep-link (#studies), lightbox, keyboard and brief form tested; gallery works with JavaScript off

## Before launch (all marked with dashed copper "to-do" tags on the pages)
1. Replace `https://www.woodnest.example` in canonical/OG/sitemap/robots/JSON-LD with the real domain (search `woodnest.example`).
2. Pages are `noindex` right now. Delete the `<meta name="robots" ...>` tag from every page when the site is ready (there is no build step any more).
3. Founders fill every `.tbc` item: project names and boroughs, quotes with written permission, founders' portrait and story, FAQ answers, company number, address, privacy policy, phone/email, where the brief form sends to.
4. The brief form posts to `/api/enquiry` (see `worker/index.js`) and emails the founders through Resend. Before launch: create a Resend account and verify the sending domain, then set `RESEND_API_KEY` (secret), `ENQUIRY_TO` and `ENQUIRY_FROM` on the Cloudflare Worker (`npx wrangler secret put RESEND_API_KEY`; the other two in the dashboard). Send a test enquiry on the live URL. Until these are set the form shows its fallback message (copy the brief). Run `npm run test:enquiry` after any change to the Worker.
5. Add `FAQPage` JSON-LD only after the founders confirm the FAQ answers.
6. Hide or remove the "To-do markers" button (class `toggle-tbc`) at launch.
7. Only real Woodnest photography goes live. No AI or stock media.
