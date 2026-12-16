# Woodnest: production integrations and third-party setup

Owner column: **Client** = founders or Woodnest Studio Ltd must create or approve it (accounts should be in the client's name, not ours). **Build** = Logic Bevers does it once the client item exists.
Prices and free-tier limits below came from third-party blog research in Dec 2026. Check each vendor's own pricing page before relying on them.

## 1. Must have to launch

| # | Item | Owner | What is needed | Status |
|---|---|---|---|---|
| 1 | Domain | Client | Register a `.co.uk` or `.com` in the company's name. Needs the registrar login kept by the client. | todo |
| 2 | GitHub repository | Build | Private repo for this folder; client added as owner. | todo |
| 3 | Cloudflare account | Client | Free plan is enough. Hosts `site/` and the enquiry Worker (`wrangler.jsonc`, `worker/index.js`). Commercial use is allowed on the free plan. Add the domain and point DNS to it. | todo |
| 4 | Resend (enquiry email) | Client | Create account, verify the sending domain (SPF, DKIM records in DNS), create an API key. | todo |
| 5 | Worker settings | Build | `RESEND_API_KEY` (secret), `ENQUIRY_TO` (set to contact@woodneststudio.com in wrangler.jsonc), `ENQUIRY_FROM` (e.g. `Woodnest <enquiries@domain>`). Then send a live test enquiry. | todo |
| 6 | Real contact details | Client | Phone or WhatsApp number, email, areas covered. Replaces the `.tbc` lines and the LocalBusiness JSON-LD. | todo |
| 7 | Company details | Client | Company number, registered address (UK law: must be on the website). | todo |
| 8 | Privacy policy and cookie notice | Client + Build | Written for the real set-up (Resend processes enquiry emails; hosting logs). Link it from the form note and footer. | todo |
| 9 | ICO data protection fee | Client | Most UK businesses that handle personal data must register and pay; check the ICO self-assessment. | todo |
| 10 | Switch to live | Build | Replace `woodnest.example` everywhere, remove the `noindex` meta tag, hide the to-do toggle, update sitemap and robots. See `site/README-LAUNCH.md`. | todo |

## 2. Strongly recommended at launch

| Item | Owner | Notes |
|---|---|---|
| Google Business Profile | Client | Same name, address and phone as the site. Biggest local-search lever. Verification can take days. |
| Google Search Console | Client + Build | Verify the domain (DNS record), submit `sitemap.xml`. Free. |
| WhatsApp click-to-chat | Client + Build | Needs a WhatsApp number only. A `wa.me` link, no API, no cost. Mobile sticky button once supplied. |
| Uptime monitoring | Build | UptimeRobot or similar, free tier. Alert to a founder's email. |
| Weekly test enquiry | Build | Confirms email still arrives (guards against an expired API key or DNS change). |
| CI on every push | Build | GitHub Actions: axe, behaviour checks, `npm run test:enquiry`, Lighthouse. |
| Instagram link | Client | Already linked to @woodnest1313. Add the site URL to the Instagram bio. |

## 3. Needs approval first (CLAUDE.md rule: no new third-party scripts or data collection without asking)

| Item | What it adds | Data it collects | Decision |
|---|---|---|---|
| Cloudflare Turnstile | Spam check on the form | Loads a Cloudflare script; browser signals | Only if real spam appears. Honeypot is in place now. |
| Analytics (Plausible, or Cloudflare Web Analytics) | Visit counts | Cookieless page-view data; no personal profile | Optional. Keeps a cookie banner unnecessary. |
| Google Analytics, Meta Pixel, ad tags | Ad tracking | Cookies, personal data | Not recommended; would require a consent banner. |
| Houzz profile | Backlink and referrals | None on our site | Only if the founders want it. |

## 4. Phase 2 (when there is content or demand)

| Item | Owner | Notes |
|---|---|---|
| WhatsApp Business Platform (Cloud API) | Client + Build | Instant alert to founders, auto-reply, follow-ups. Needs a verified Meta business account, a dedicated number, approved message templates and the client's consent line on the form. Per-message fees apply (UK roughly 1p to 5p, verify on Meta's page). |
| CRM (HubSpot, Pipedrive or Airtable) | Client + Build | Worker forwards each enquiry as JSON. The CRM then becomes the record. |
| Booking (Cal.com) | Client | Site-visit slots. |
| CMS (Decap or Sanity) | Build | Founders add projects and quotes themselves. Only when there is a steady flow of content. |
| Service and case-study pages | Build | Only with at least four finished-room photos and real text each. |
| FAQPage structured data | Build | Only after the founders confirm the FAQ answers. |

## 5. Content the founders must supply (blocks launch)

Founders' portrait (replaces the illustration on About) and story; exact experience wording; year founded; 3+ client quotes with written permission; project names and boroughs with permission; the real budget bands; process wording and FAQ; original (not WhatsApp-shrunk) photos for the best twelve; real filmed hero loop; one finished kitchen (then re-add the Kitchens row on Home); day and night pair of one wall. Full wording for requests is in `design/TRUST-AND-SHOOT-KIT.md`.

## 6. Secrets handling

Never commit keys or personal data. Secrets live only in the Cloudflare dashboard (or `npx wrangler secret put NAME`). Rotate the Resend key if a team member leaves. Keep a record of who owns each account in the client's password manager.
