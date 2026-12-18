# Woodnest Studio: Website Project (Atelier Light)

This file tells Claude Code how to design and build the Woodnest website. Read it fully before changing anything. Record every decision in "Decisions log" at the bottom. It replaces the earlier Palette C (Forest & Brass) version.

## Project context

- Client: Woodnest Studio Ltd, a bespoke joinery studio in West London (Instagram: @woodnest1313).
- What they make: wardrobes, media walls, studies, libraries and shelving, bedrooms. Kitchens are offered but no finished kitchen has been photographed yet.
- Founders: Dharmpreet Singh and Gurkirat Singh. About ten years of experience (each or combined: confirm); the studio is about two years old.
- Today every client comes by recommendation. The site's job is to turn strangers into enquiries.
- Delivered by: Logic Bevers (use this spelling wherever the agency is named).
- Brand direction: **Atelier Light**. Calm, precise, led by photography, set out like an architect's drawing sheet. Pale plaster page, ink-black serif headings, one copper accent, one dark film at the top.

## The one rule

Rank every decision: **proof, then clarity, then beauty.** A stranger spending serious money needs evidence first (real rooms, named founders, a clear process, real client words). Style comes after.

## Reference prototype (the target)

A clickable prototype of the Atelier Light design exists and is the visual reference for the build: five views (Home, Work, About, Process, Contact), filterable gallery with lightbox, guided enquiry brief, mobile layout. Its files are in `prototype/` of the handoff pack (index.html plus `media/` and `images/`). Rebuild it properly in the repo's framework; do not ship the prototype as the site. Anything shown with a dashed copper outline (class `tbc`) is content the founders must supply; keep those markers visible in builds until replaced.

## Design

Full values are in DESIGN-SPEC.md. Summary:

- Colours (the green set is current, confirmed by the client 2026-12-16; values and all shades live in `:root` of `site/css/style.css`): plaster `#F2F0E4`, paper `#FAF8F0`, sand `#D3DEC6`, ink `#14180F`, muted ink `#4E5547`, line `#CBD0B8`, copper `#A5602F`, walnut `#7A5228`, button `#8F5428`, night (dark green) `#1B3226`. Supersedes the earlier plaster/black set.
- Type: Newsreader (headings, light), Hanken Grotesk (body), DM Mono (small labels). Self-host, subset to Latin.
- Copper is for the main button, links and small details only. The dark film is the only dark moment above the footer and the closing call to action.
- No heavy scroll animation or 3D. Allowed motion: the hero film, image hover scale, a cursor label on cards, the services hover preview. All stops under `prefers-reduced-motion`.

## Hero film

- Muted, looping, 15 s, 1920x1080, MP4 plus WebM (about 3 MB each), poster image, plays by default on every device, with a Pause button (client decision 2026-12-18).
- Current film is built from five straightened photos of finished rooms with a slow push-in and a "lights come on" ramp on the real LED glow. It is a stand-in for a real filmed loop. When the founders film 10 to 15 s of one finished room (see TRUST-AND-SHOOT-KIT.md), swap it in with the same spec.
- Only Woodnest's own footage. Never stock or AI video.

## Launch scope: 5 pages

| Page | Purpose | Main content |
| --- | --- | --- |
| Home | First impression in seconds | Film hero; studio statement and facts; three selected projects; services index with hover preview; five-step process teaser; client quotes; recent-rooms strip with Instagram link; closing call to action |
| Work | Prove the standard | One filterable gallery (All, Wardrobes, Media walls, Studies, Libraries and shelving, Bedrooms), lightbox, project name and borough per image once permitted |
| Process | Remove fear of the unknown | Five steps, "on site" photographs, FAQ once the founders write it |
| About | Put faces to the brand | Founders' story and portrait, three honest statements of how they work |
| Contact | Capture the enquiry | Guided brief (type, room, timing, budget band), then name, contact, area, note; direct phone, email, areas covered |

Phase 2, only when content exists: one page per service (Wardrobes, Media walls, Studies, Libraries, Bedrooms, Kitchens), project case-study pages, journal. Do not build thin pages. A service page needs at least four finished-room photographs and real text.

## Images

- Source of truth: `IMAGE-PLACEMENT-GUIDE.md` lists every image, its slot, size, focus point and alt text. Do not repurpose a photo in a different slot without checking it.
- All photos are Woodnest's own work. Never use stock or AI images as Woodnest work. The Weavy/AI concept images from earlier rounds must not ship.
- Photos were straightened (perspective), colour-corrected and cut to slot ratios. Two TV screens were blanked to a switched-off screen. Record any further retouching in the decisions log.
- Not for the portfolio: unfinished-room shots (use only on the Process page as "On site"), photos with identifiable people on screen or in mirrors, the puja/Om unit (needs written client permission).
- Use `<img>` with width and height, `loading="lazy"` below the fold, WebP or AVIF with JPEG fallback, alt text from the guide.

## Enquiry path

- One calm call to action per page: "Start your brief".
- The guided brief collects: need, room, timing, budget band, name, phone or email, postcode or area, note. Keep it short. Budget bands are placeholders until the founders set them; never publish prices.
- Decide the destination before launch: email, WhatsApp Business, or a CRM. Store no submissions in the repo.
- Show a phone or WhatsApp number in the header area on every page once supplied (mobile: sticky button).

## Trust requirements (launch blockers)

1. Founders' portrait and story in their own words.
2. At least three real client quotes with written permission (see kit for the request wording). Keep proof on file.
3. Project name and borough for every shown project, with the client's permission.
4. Areas covered, phone, email, company number, address, privacy policy and cookie notice.
5. Google Business Profile (and Houzz if used) with matching name, address and phone.

## Performance and mobile

- Mobile first; test on a real phone at 390 px and desktop at 1440 px.
- Compress and size every image; hero video under 4 MB; Lighthouse check before every release and fix regressions before merging.
- Accessible: contrast, real alt text, keyboard navigation, visible focus, reduced-motion respected, lightbox closes on Escape.

## Search and discoverability

- Real text on every page. Page titles, meta descriptions, structured data (LocalBusiness; projects as CreativeWork once case studies exist).
- Local relevance: "bespoke wardrobes West London", "media wall West London" via real service pages in phase 2, not doorway pages.
- Link site and Instagram to each other.

## Content rules

- Facts only. Do not invent awards, clients, testimonials, numbers, dates or claims about materials, workshop or timescales. Missing facts stay as visible `tbc` placeholders and are listed under Open items.
- Tone: calm, precise, confident. No hype words ("stunning", "world-class", "dream").
- Prices are not published. Never invent pricing.
- Do not state "fitted by the founders", timescales, "fixed quote" or any process promise until the founders confirm it.

## Revamping the existing build

The site is partly built in this repo. Do NOT start from scratch.

1. Read the repo first: framework, folders, components, routes, styles, content. Write a short summary of what exists against the page table above and show it before changing anything.
2. Keep what works: routing, forms, SEO setup, build and deploy config, real content already written.
3. Put tokens and fonts from DESIGN-SPEC.md in one place (CSS variables or theme). No hard-coded colours or fonts elsewhere.
4. Work in this order: header, footer, mobile menu; Home; Work (gallery and lightbox); Contact (guided brief); Process; About. Check each at 1440 px and 390 px before moving on.
5. Replace old green Palette C styling and any AI concept images. Mark any remaining stand-in with `TODO: replace with real Woodnest photo`.
6. Small commits, one page or component group at a time. Say what was removed or replaced.
7. If existing code conflicts with the design or this file, stop and ask.

## Working agreements

- State the plan in a few lines before large changes and wait for approval.
- One concern per commit, clear messages.
- No new dependencies, analytics or third-party scripts without asking and saying what data they collect.
- Do not change structure, colours or type without recording it below.
- Never commit secrets or personal data.
- When a request conflicts with "The one rule", say so and propose an alternative.

## Open items

- [ ] Founders approve the design (green palette, footer, Process and design page)
- [ ] Company number, retention period, Terms details (deposit, payment, VAT, lead time, scope of fitting, cancellation and refunds, aftercare, insurance, complaints reply time)
- [ ] Founders' portrait and "What to expect" statements; project names and boroughs with permission
- [ ] Real filmed hero loop; finished kitchen photographs; day and night pair of one wall; original photo files for the best twelve
- [ ] Process wording, FAQ answers, budget-approach wording and areas list confirmed by founders
- [x] Resend, domain and Vercel email settings: live test passed 2026-12-17. Turnstile only with approval
- [ ] Domain and hosting: replace `woodnest.example`, remove `noindex`, hide the to-do markers button, deploy and re-test on the live Worker
- [ ] Solicitor check of Privacy, Cookies and Terms; Google Business Profile; written permission for the puja unit photos
- [ ] Real-device checks (phone, Safari, slow network, screen reader)

## Decisions log

- 2026-12-18: Thank-you page added at `/thank-you/` (noindex, not in the sitemap). A sent brief now goes there, from the script and from the no-JS post redirect in `worker/index.js`, so each enquiry is one page view that analytics can count later. The failure message and copy-the-brief fallback stay on Contact. The quick name-and-phone form and photo upload were not built (they need a reply-time promise and a decision on file handling).

- 2026-12-18: SEO round from the client's build plan (SEO only). The client says the founders have confirmed the Process and About wording, so the draft labels are removed (this covers the process steps, finish options, FAQ answers and the three statements). Rooms headings rewritten as local search phrases; 'Areas we cover' added to Home and every footer (the borough list already on the Process FAQ); breadcrumb data on five pages and FAQ data on Process; a share image per main page; descriptive alt text on the Rooms photos; 404 business data and its unfinished Kitchens row removed; sitemap dates. Legal pages stay noindex (client's choice over the plan). Not done: new titles (approved copy not supplied), room paragraphs (founders' words needed), review markup, analytics.

- 2026-12-18: Client wants the hero film playing by default. It now also plays with data saver or reduced motion on (an exception to "all motion stops under prefers-reduced-motion", for the film only; the Pause button remains). If a device blocks autoplay it starts on the first touch.


- 2026-12-18: The hero film now plays on phones too (Home and 404), at the client's request; before, phones showed the still picture on purpose. It starts after the page has loaded and has the Pause button. Data saver and reduced motion still get the still. Costs about 3 MB of mobile data per first visit; no smaller phone version yet.


- 2026-12-17: Emulated phone test (320, 390, 430 px, touch). Features all worked. Fixed: at 320 px the WhatsApp button in the bottom bar ran off screen; buttons, filter chips and FAQ questions now have comfortable tap sizes on touch screens. Real iPhone and Android checks still open.


- 2026-12-17: At the client's suggestion the header shows an outlined "Call us" button (tel: link) instead of the written phone number; the number stays in the footer and on Contact.


- 2026-12-17: Fixes from the client's SEO plan: phone number in the desktop header (hidden 821 to 1000 px) and a Call button in the phone bar; "By room" text under the Work gallery (describes only what the photos show); "What happens next" on Contact (wording from Terms section 4); titles under 60 characters; Privacy, Cookies and Terms set to `noindex,follow` and dropped from the sitemap (supersedes the earlier SEO entry for those pages). Project list with boroughs skipped for now.


- 2026-12-17: SEO pass at the client's request. Site opened to search (`noindex` removed from all pages except 404 and the `/design/` redirect), to-do markers button removed, page titles and two descriptions rewritten for local searches, business structured data extended (email, services; no street address), bare domain redirects to www (`vercel.json`), two unanswered FAQ questions removed and "changes during the project" answered from the client's Terms section 5. Draft labels on Process and About stay until the founders confirm the wording. Marketing plan in `design/LEAD-PLAN.md`. No analytics or third-party scripts added.


- 2026-12-17: Live enquiry test passed: the client sent a brief from the live Contact page and it arrived at contact@woodneststudio.com.


- 2026-12-17: Footer shortened back to the company name at the client's request. Number, registered office and "Registered in England and Wales" are on `/terms/` (number and office also on `/privacy/`), which meets the website disclosure rule without repeating the address on every page.


- 2026-12-17: Added, with the client's approval, one sentence at the top of `/cookies/`: the site sets no cookies and only stores a temporary (session storage) flag so the intro plays once per visit. Update it if analytics or any cookie is added.


- 2026-12-17: Client supplied the full Cookie Policy. Put on `/cookies/` word for word, replacing the draft. It describes a consent banner, cookie settings, analytics and marketing cookies that the site does not have; the draft's true statement (no cookies, one session-storage flag for the intro) is no longer on the page. To be trimmed or confirmed by the solicitor.

- 2026-12-17: At the client's request, company number 16856230 and the registered office are now in every page footer and in section 2 of `/terms/` (an addition to the client's Terms wording).

- 2026-12-17: Client supplied the full Privacy Policy (19 sections). Put on `/privacy/` word for word with a "Last updated: 17 December 2026" line, replacing the draft and its `tbc` markers. It gives company number 16856230 and registered office 33 Pinglestone Close, Harmondsworth, West Drayton, UB7 0DJ, so these are now public (supersedes the 2026-12-14 decision to keep the address off the site). Note: it describes analytics, marketing cookies and cookie settings that the site does not have. Solicitor check still open.

- 2026-12-17: Client supplied the full Terms and Conditions (21 sections). Put on `/terms/` word for word, with a "Last updated: 17 December 2026" line, and the page published again (footer links, sitemap, `.vercelignore` line removed). This replaces the earlier draft, including its `tbc` markers and the registered office address. Not in the new text and still needed: company number and registered office (normally required on a UK company website). Solicitor check still open.

- 2026-12-17: Terms page hidden at the client's request: footer links removed from all pages, dropped from the sitemap, and `/site/terms` added to `.vercelignore` so it is not deployed. The page file stays. To restore: delete that line, put `<a href="/terms/">Terms and conditions</a>` back after the Cookie policy link and re-add the sitemap entry.

- 2026-12-17: End-to-end review of the live site. Found: `/design/` returned Page not found because the `design` line in `.vercelignore` also matched `site/design/`; anchored to `/design` and `/prototype` (needs a push to reach the live site). Everything else passed (99 of 100 browser checks, the one failure being this). No email was sent.

- 2026-12-17: Site deployed on Vercel at www.woodneststudio.com. Checked live: pages 200, unknown page 404, `.dev.vars` and `CLAUDE.md` not served, security headers present, empty enquiry 422, cross-site 403. No email sent from the live site yet. The `woodnest.example` placeholder is replaced by `https://www.woodneststudio.com`. `noindex` and the to-do markers stay until the client says to open the site to search.

- 2026-12-17: Client asked for non-price wording instead of the placeholder budget bands. The brief now asks "Budget approach": Keep it simple, Balance cost and finish, Finish comes first, Not sure yet. The "placeholders" note was removed (it existed under the bands; the deep test review wrongly said there was no marker), and the "budget range/band" wording on Home, 404 and Process was reworded. Founders may want to change the option wording.

- 2026-12-17: Deep test pass, then three fixes: (1) `.vercelignore` added so a direct Vercel CLI upload cannot include `.dev.vars`, `design/` or `prototype/`; (2) the hero film now has a Pause/Play button, top right, shown only when the film loads (WCAG 2.2.2; Home and 404); (3) while the phone menu is open the rest of the page is `inert`, so keyboard focus stays in the header. Still open: the Contact budget bands show prices publicly with no to-confirm marker (founders to set them), and hero text contrast over the film.

- 2026-12-17: Hard-coded colours in CSS files, `<style>` blocks and `style` attributes moved into tokens in `:root` of `site/css/style.css` (32 shade tokens and 12 `-rgb` channel tokens used as `rgba(var(--paper-rgb),.8)`). Values are unchanged: computed colours of 6,633 elements on 10 pages at two widths were identical before and after. Rule from now: add colours only in `:root`. Still literal: SVG presentation attributes in HTML (20) and colour strings in `site/js` (57), plus meta `theme-color`. Some shade names are near-duplicates and could be merged, which would change the look slightly, so not done.

- 2026-12-17: Hallmark audit (`design/hallmark-audit.md`, report only; the skill is installed locally and git-ignored, hooks NOT enabled) and its 10 real defects fixed: footer and standalone links now at least 24 px tall; every label raised to the 12.5 px floor (`.78rem`, including Elevation tabs, brief progress and captions, FIG labels, hero trust line, title block); hero height also set in `svh`; `transition: all` replaced by named properties (3 places); the brief tile focus ring no longer fades; hover frames and the services row animate `transform` instead of `inset` and `padding`; disabled send button and arrows show more than opacity; `overflow-x: clip` on html and body; Contact grid uses `minmax(0, …)`; straight apostrophes in prose made typographic. Not changed (deliberate brand choices, listed in the report): tracked capitals, DM Mono labels, italic word in headings, arrows in link labels, literal colours (worth moving into `:root` later). Re-tested: 100/100 behaviour and axe checks, no sideways scroll at 1440 or 390 px, enquiry worker test.

- 2026-12-16: Hosting is Vercel (client decision), not Cloudflare. Added `api/enquiry.js` (adapter that reuses `worker/index.js`; env vars `RESEND_API_KEY`, `ENQUIRY_FROM`, `ENQUIRY_TO` set in the Vercel dashboard) and `vercel.json` (serves `site/`, security headers copied from `SECURITY`; `site/_headers` removed as it is Cloudflare-only). Adapter tested locally with Node (422, cross-site 403, 503 unconfigured); NOT tested on Vercel. `wrangler.jsonc` and the Worker stay as the shared handler. Keep `vercel.json` headers and `SECURITY` in step. The Open items line about Cloudflare/Worker deploy now means Vercel.

- 2026-12-16: Found running the Worker locally (`npx wrangler dev`): the security headers added earlier only reached `/api/*`, because pages are served by the assets layer without calling the Worker. Added `site/_headers` (same values as `SECURITY` in `worker/index.js`; keep the two in step). Verified locally on a page: CSP, frame, HSTS present, and `/_headers` itself is not served. The enquiry endpoint locally: empty post 422, cross-site 403. A real send is not yet tested.

- 2026-12-16: The real domain is woodneststudio.com (verified in Resend). The public and enquiry address changes from contact@woodnest.com to contact@woodneststudio.com on Contact, Privacy, Cookies, Terms and `ENQUIRY_TO` in `wrangler.jsonc`; sender will be `Woodnest Studio <enquiries@woodneststudio.com>` (secret `ENQUIRY_FROM`). Earlier entries below that mention woodnest.com are history. `woodnest.example` placeholders still to be replaced at launch.

- 2026-12-16: Code review and fixes. (1) Contact: the drawing's title block still showed "Not chosen yet" twice (`brief.js` and the page); now a dash. (2) `site.js`: a malformed `?cfg=` or `?room=` address (for example `%E0%A4%A`) threw and stopped the rest of the brief form's script; decoding is now guarded. (3) Worker: refuses cross-site posts (Origin mismatch, 403) and bodies over 20 KB (413), and a network failure reaching Resend now returns a clean 502 instead of an unhandled error; all three are in `tools/test_enquiry.mjs`. (4) Removed `site/js/teaser.js`, which no page loads. (5) README-LAUNCH test results and this Open items list refreshed. Not changed: no rate limiting on the enquiry endpoint (add Cloudflare rate limiting or Turnstile at deploy), CSP still allows inline script and style.

- 2026-12-16: Security headers added in `worker/index.js` (every response except redirects): nosniff, frame denied, referrer policy, a permissions policy, HSTS (6 months, no subdomains or preload yet) and a Content-Security-Policy that allows only the site's own files. It still allows inline scripts and styles because several pages use inline blocks; tightening that needs hashes or moving them out. Tested by serving all pages with the policy applied: 0 violations, and `tools/test_enquiry.mjs` now checks the headers. NOT tested on a deployed Worker (local static server does not run it). If a third-party script or embed is ever added, the policy must be updated. Also fixed: the hidden duplicate headline on `404.html` is now an `h2`, so 404 has one `h1`.

- 2026-12-16: Full test round (local, Edge, mobile-throttled Lighthouse). Lighthouse performance: Home 92, Work 94, Process 97, About 96, Contact 92; accessibility 100 on all; best practices 100 (Work was 96 because `.mono` labels were 11.84 px, so `.mono` is now .78rem = 12.5 px); SEO 69 only from `noindex`; CLS 0 everywhere. axe (wcag2a/aa, 2.1, 2.2 AA, best practice) on 9 pages at 1440, 768 and 390 px: 0 violations. Scripted behaviour checks (100 in total, all passed): no console or script errors, no sideways scroll, Work filter, lightbox open and Escape, brief panel, form fields and honeypot, quotes, footer legal links, phone and WhatsApp links, skip link, reduced motion, mobile menu, sticky bar, 404 and the Design redirect. Enquiry worker test passed (mocked Resend). Text-overlap scan: no real overlaps (closed FAQ items and a wrapped inline link give false positives). Not covered: real phone, Safari, slow network, live form send (Resend not configured), screen reader. Known small items: 404 contains a second `<h1>` in a hidden block; Process has one stray `</div>` (harmless); no security headers (CSP etc.) are set by the Worker.

- 2026-12-16: Performance fixes. (1) Work layout shift (CLS 0.25 to 0): the filter chips re-wrapped when the DM Mono labels swapped in, so DM Mono 400 and 500 are now preloaded on Home, Work, Process, About, Contact and Rooms (30 KB), along with the Newsreader italic. Work performance 79 to 94. (2) Home: the hero poster was preloaded twice (WebP and JPEG; the video only uses the WebP), the JPEG preload removed; Home performance 83 to 89-92 (LCP 4.2 s to about 3.2-3.6 s on the throttled mobile test, 533 KB transferred). Tried and reverted: loading `process.css`, `elevation.css` and `wall.css` asynchronously, which improved first paint but made the headline later. The intro overlay was tested and is not the cause.

- 2026-12-16: Lighthouse (mobile, local, Edge) and axe run on Home, Work, Process, About, Contact (axe also Stories, Privacy, Cookies, Terms). Lighthouse: accessibility 100 and best practices 96-100 everywhere, SEO 69 only because pages are `noindex` (expected until launch), performance 79-93 (Home 83, LCP 4.2 s; Work 79, CLS 0.25). axe: 0 violations at 1440 px; at 390 px one "content outside landmarks" finding from the sticky contact bar, fixed by giving it `role="region"` and a label, now 0. Work CLS reduced from 0.25 to 0.20 by preloading the Newsreader italic font; still above the 0.1 target, cause not yet found. Work also flags `.mono` labels (11.8 px) as small text.

- 2026-12-16: Sitemap now lists Privacy, Cookies and Terms (still `noindex` until launch, then the `noindex` tags and the `woodnest.example` domain both need replacing). `/design/` is now only a redirect to `/process/#design` (done by someone else), so it needs no heading or description and is not in the sitemap.

- 2026-12-16: Enquiry destination decided by the client: contact@woodnest.com. Set as the plain variable `ENQUIRY_TO` in `wrangler.jsonc` (a public business address already on the site, not a secret). Still to do: `RESEND_API_KEY` (secret), `ENQUIRY_FROM` on a Resend-verified domain, a live test. The form returns "not_configured" until those exist.

- 2026-12-16: Contact email supplied by the client: contact@woodnest.com (written lowercase). Added to Contact, Privacy, Cookies and Terms in place of the `tbc` markers. The value given for "company number" was +44 7878 898439, which is the phone number already on the site, so no company number was added and it stays `tbc`. The enquiry worker's `ENQUIRY_TO` / `ENQUIRY_FROM` are not set from this; destination to be confirmed.

- 2026-12-16: Client confirmed: keep the green palette now in `:root` (night `#1B3226`, sand `#D3DEC6`, plaster `#F2F0E4`). The Design section colours above were updated to match, and the Home hero scrim, which Claude had made neutral black, is green again so hero, closing band and footer agree. Note for the record: "Atelier Light replaces Palette C" (2026-12-11) was about a different green set; the client has chosen this one. Copper text on this dark green still needs the light copper `#E0A070`; the dark-only-for-film rule is unchanged.

- 2026-12-16: Footer ideas (night black, big phone line, legal row, wordmark) NOT built by Claude: on checking, the footer on disk had already been rebuilt by someone else (Rooms we build column, Instagram and WhatsApp icons, opening hours, cropped wordmark, legal bar with Privacy, Cookie policy and Terms and conditions, new `/cookies/` page), and `:root` in `style.css` now holds a green palette (`--night:#1B3226`, `--sand:#D3DEC6`, `--plaster:#F2F0E4`), which contradicts the Atelier Light tokens above (`--night` #0E0D0B). Claude only removed a duplicate "Terms" link that its own footer script had added next to the legal bar's Terms link. Palette to be confirmed by the client.

- 2026-12-16: New `/terms/` page (website terms plus terms of supply), drafted by Claude from `design/TERMS-DRAFT.md` and linked from every footer. At the client's request the registered office "33 Pinglestone Close, UB7 0DJ" (postcode normalised from "Ub70dj"; the supplied street address is now public on this page only, which reverses the 2026-12-14 decision to keep it off the site) and the company name are filled in. Business facts were NOT invented: deposit and payment, lead times, scope of fitting, cancellation and refunds, aftercare, insurance, email and company number stay as visible `tbc` markers for the founders. Page is noindex like the Privacy page; needs a solicitor's check (cancellation wording for made-to-measure goods) before launch.

- 2026-12-16: Fixed text collisions from the route 1 polish. The overlapping Selected work photos put one caption over another photo, so they no longer overlap (stagger only). Hero headline reduced (max 7.2 rem), the hero title block is hidden below 1280 px wide or 760 px high, and on phones the hero has bottom padding so "See the work" is no longer hidden behind the sticky bar. Rule for later: never overlap elements that carry text.

- 2026-12-16: Route 1 polish on Home (CSS only): hero is full screen with oversized headline; the hero scrim was still the old Palette C green and is now neutral night; Selected work photos overlap with a plaster frame. Motion and rules unchanged. The Home "Try it / Design your own wall" block (not made by Claude) already promotes the Design tool, so nothing was added for that.

- 2026-12-16: Home refresh rolled out (CSS only, end of `style.css`): Work, Process, About and Contact get larger page and section headings and more section spacing; the Work gallery gets FIG numbers and corner crop marks like Home's Selected work (numbers follow the column order and are not tied to a filter). Header, footer, forms and About's own CSS are unchanged.

- 2026-12-16: Home refresh, CSS only (end of `style.css`, scoped to `body[data-page="home"]`): (5) larger section headings and more space between sections; (1) "FIG. 01–03" labels and corner crop marks on the Selected work photos, which tighten on hover (no dimensions or facts invented); (3) Selected work is now a bento grid, one large photo beside two smaller ones, one column on phones. Motion stays within the allowed list (hover only, off under reduced motion). Not done from the graded list: frosted header, page transitions, cursor glow, night view, 3D, lights-on toggle (waiting for a real day and night photo pair).

- 2026-12-16: The two full-width photo bands on Home (walnut library and sage green study) removed at the client's request. The sand sections and copper details from the 2026-12-14 colour change stay; the unused `.band` CSS is left in `style.css`.

- 2026-12-16: Contact "Your brief so far" panel no longer lists every field as "Not chosen yet" (read as a bug). It now shows only the rows the visitor has filled in, and before any choice says "Your choices appear here as you make them." (`site.js`). The brief text that is emailed or copied is unchanged.

- 2026-12-16: Process page "On site" label no longer says "Real work in progress" (client request). The `/design/` page's own header nav was missing the Design link (it was in every other page's nav), so it vanished once you opened that page; added it with `aria-current`. The Design page and the Design link were not made by Claude.

- 2026-12-16: Home placeholder clean-up from the client's reviewed wording. (1) Process steps reworded on Home and Process to the safe version (no "written quote", no "start date"); the "draft, confirm with founders" tag stays until the founders confirm they give a quote and leave the room clean. (2) Client quotes un-hidden (another edit had hidden them; client confirmed written permission is on file). (3) New `/privacy/` page (plain-English draft from the client, `tbc` for company number, registered address, email and retention period; says no advertising or tracking cookies, true while the site has no analytics; to be checked by a solicitor or ICO guidance); footer links on all pages and the Contact form note now point to it. (4) Home headline and label changed from "Recent rooms, lit and finished" to "Finished rooms". (5) Project cards, the two photo bands and the six section 06 tiles now use each photo's description as its caption; the "Project name · Borough" markers on them are gone. (6) Home title and description rewritten ("Woodnest Studio | Bespoke joinery in West London"). (7) Fixed a site-wide layout bug: `.pagehead` set `padding: X 0 Y`, wiping the side gutters, so page headings sat flush against the screen edge on About, Contact, Process, Work; now only top and bottom padding are set. Kept: "Sheet 01/02/03" labels. Hero film still needs real footage. The "Design" menu link and "Design your wall" button were not made by Claude.

- 2026-12-14: New "Woodnest Studio" lockup rolled out to the rest of the kit: horizontal (light and dark) and stacked SVGs regenerated and copied to `brand/`, `site/brand/` and `prototype/brand/`; `brand/logo-horizontal-{dark,light}.png` re-rendered (1600x340, plaster and night backgrounds) with headless Edge; `brand/README.md` updated. Favicon, Apple touch icon and Instagram avatar are the mark only (no wording), so they were left as they are. `tools/make_logo.py` no longer writes the inline logo snippet. The favicon and avatar PNGs were not regenerated.

- 2026-12-14: Logo redrawn (client: "not up to the mark"). Three options were compared on light and dark; chosen: mark plus "Woodnest" in Newsreader Light and "Studio" in Newsreader Light Italic on one line, matching the italic emphasis in the site headings. The earlier two-line WOODNEST / spaced STUDIO version (tiny letters) is dropped. Same file serves header and footer (`woodnest-logo-header-{light,dark}.svg`, viewBox 353x56). Footer logo now uses the light header file at 48 px high instead of the old descriptor lockup. Still not updated: `woodnest-logo-horizontal-*`, stacked, favicon, apple-touch icon, social avatar, `prototype/brand`.

- 2026-12-14: Header logo now reads Woodnest Studio: mark, WOODNEST, and STUDIO (DM Mono, justified to the same width) beneath. Chosen over one line because a one-line version is about twice as wide and crowds the mobile menu. Supersedes "Header uses the no-descriptor lockup" and the earlier note that the logo still read "Woodnest". Regenerated only `site/brand/woodnest-logo-header-{light,dark}.svg`; the footer lockup already read "STUDIO · BESPOKE JOINERY". `tools/make_logo.py` now reads fonts from `site/fonts` and writes to `site/brand` (needs `fonttools` and `brotli`, installed once into the local Python, not the repo). `prototype/brand` was not updated.

- 2026-12-14: Five photos rebuilt from full-size originals (studies g1 `5.jpeg`, media-walls g3 WhatsApp-named original, libraries g2, bedrooms header `aaaaa.jpeg`, wardrobes g4), using OpenCV (installed once with pip, `opencv-python-headless`, outside the repo) to line each original up with the existing straightened version, so the same crop and straightening are kept at up to 2400 px. Colours were fitted to the existing corrected versions, and the blanked TV screen on media-walls g3 was kept from the old version. WebP 480 to 1600 at quality 90 with a light sharpen; `prototype/images` sources replaced by the 2400 px versions (old ones are in the session scratchpad only). `home/service-wardrobes` is unchanged: its best original (`fasd.jpeg`) is 1600x1200 landscape and the 4:5 crop is already at full resolution. The script is not kept in the repo.

- 2026-12-14: Photo sharpness. The six Home 06 photos' WebP files were over-compressed (for example `studies-g1` 1200w was 23 KB). Re-exported from `prototype/images` with WebP quality 90 plus a light unsharp mask (87 KB), and `tools/make_images.py` now uses quality 90 so `npm run images` will not undo it. The photos are still limited by their sources (phone captures; `home/service-wardrobes` is only 959 px wide). Full-resolution originals (up to 5120x3840) exist in `Woodnest/Picture and videos/`, but the site versions were straightened and colour-corrected, so swapping to originals means redoing that retouching; not done yet.

- 2026-12-14: Home 06 tiles no longer crop photos to 4:5: each tile is a fixed height (300 to 460 px) at the photo's own ratio, so nothing is zoomed in and the 1200w/1600w files are used at near 1:1. Supersedes the "tall 4:5 tiles" wording above. The source photos are still WhatsApp-shrunk; original files (open item) are the real fix for any remaining softness.

- 2026-12-14: Home section 06 images looked pixelated: the tiles crop landscape photos to 4:5, but `sizes` described the tile width (400px), so the browser chose the 480w file and upscaled it. `sizes` now describes the cropped image's real width (`(max-width:760px) 150vw,900px`), so the browser picks 1200w or 1600w. Rule for any tall crop of a landscape photo: size `sizes` to the rendered image width, not the tile width.

- 2026-12-14: Home colour balance (client: page felt too subtle). Approved by client: (1) two full-width photo bands (`libraries-header` before 02, `studies-header` before 05; Phase 2 header images, free to use; captions carry a `tbc` project name and borough), (2) new token `--sand: #E1D6C3` behind sections 03 and 05 in place of paper, (3) copper rules (2 px) and larger copper section numbers on Home, plus copper step labels, service numbers and fact labels. New colour is a token in `:root` (`style.css`). Dark-only-for-film and copper-for-details rules unchanged; the bolder options (dark quotes section, solid copper band) were NOT done. Contrast: #7F4420 and ink2 on sand both pass AA.

- 2026-12-14: Home quotes now auto-rotate every 8 s (`js/quotes.js`): off under reduced motion, paused on hover/focus, off-screen or hidden tab, stops for good once the visitor picks a quote, with a Pause/Play button (WCAG 2.2.2).
- 2026-12-14: Home "06 / Recent rooms" rebuilt (client found it boring): tall 4:5 tiles with category captions linking to the matching Work filter, staggered rhythm, hover reveal, drag/arrow/keyboard scrolling with a progress line, a closing "See all work" tile, and a visible headline "Recent rooms, lit and finished." (`js/strip.js`, end of `style.css`). Allowed motion only: image hover scale and small reveal.

- 2026-12-14: Home "05 / In their words" made interactive (`js/quotes.js`, styles at the end of `style.css`): one large quote at a time with client-name tabs, prev/next, counter, progress line, arrow keys and swipe. No autoplay (calm; reduced motion respected). Without JS all three quotes still show as a grid. Same on 404, which mirrors Home.

- 2026-12-14: The WhatsApp kitchen video (unfinished kitchen, no people visible) is used on Process as an "On site" clip only, not as the hero: first 14 s, muted, 540x960, MP4 0.67 MB + WebM 0.56 MB (`site/media/on-site-kitchen.*`), poster frame, user-started (controls, no autoplay, `preload="none"`). Original stays outside the repo. Client permission for showing this home confirmed on file by the founder 2026-12-14.

- 2026-12-14: At the client's request the "Company no. · registered office" placeholder was removed from every footer (client says the registered office is the address already supplied). The street address is still NOT shown on the site (see earlier entry). Note: UK limited companies are normally expected to show company name, number and registered office on their website; revisit before launch.

- 2026-12-14: Hero video offered (`Woodnest/Picture and videos/WhatsApp Video 2026-12-13 at 11.51.05 PM.mp4`) NOT used: it shows an unfinished kitchen (worktops not fitted, taped wall, builders' items), is portrait 720x1280, 38 s, WhatsApp-compressed, with audio. Rules: hero is finished rooms only, 1920x1080, 15 s. Could be considered later as an "On site" item on Process.
- 2026-12-14: Areas covered set by the client to "whole London", with key boroughs picked by Claude (Ealing, Hounslow, Hillingdon, Hammersmith and Fulham, Richmond upon Thames, Brent, Harrow, Kensington and Chelsea, Westminster, Camden, Islington, Wandsworth); shown on Contact and the Process FAQ; JSON-LD `areaServed` now "London". Founders to confirm the list.
- 2026-12-14: Process FAQ drafted by Claude: added "What do you make?" and "What should I include in my brief?"; answered visit-before-quote (from the five steps), prices (not published, written quote after brief and measure) and areas. Still `tbc`: timescale, seeing finished work in person, changes after sign-off. No timescales, fixed-quote or fitted-by-founders claims. `FAQPage` JSON-LD NOT added until founders confirm the answers.

- 2026-12-14: Three client quotes added on Home and 404 verbatim (Harish Solanki, Kaushik, Neha Tomar; names only, no area given). Founder confirmed 2026-12-14 that written permission is on file for all three; the `tbc` marker was removed. Keep the proof on file. Two quotes mention a home temple (puja unit photos still need written permission) and one mentions a kitchen (Kitchens stays off the site until a finished kitchen is photographed).

- 2026-12-14: Visible brand text changed from "Woodnest" to "Woodnest Studio" (copy, logo alt, hero aria-label) on all six pages, at the client's request. Supersedes the "Name is Woodnest" line under Brand. The logo artwork itself is unchanged (it reads "Woodnest"); a "Woodnest Studio" lockup would need new files. URLs, file names and the Instagram handle are unchanged.

- 2026-12-14: Street address withdrawn from the public site (may be a home address); pages show "West London" only. Company name confirmed as Woodnest Studio Ltd. Company number and registered office still `tbc` (a UK limited company normally shows both; the registered office may differ from the working address). The supplied address stays out of the repo's public pages.

- 2026-12-14: Contact details supplied: phone and WhatsApp +44 7878 898439 (same number). Added to every page footer and the Contact "Direct" panel; the mobile sticky bar now has a WhatsApp button beside "Start your brief". Company number, email, areas covered and privacy/cookies still `tbc`. Number not yet in LocalBusiness JSON-LD.

- 2026-12-13: Founders' story and experience wording supplied (about two years old; roughly ten years hands-on in interior design, stated as a fact about both). About, Home and 404 copy already matched; removed the two About `tbc` markers and replaced "Studio founded 20XX" with "Studio began: About two years ago" on Home and 404. Story chapters removed from About (HTML, CSS, JS) because they repeated the opening paragraph; the scroll effect went with them. "What to expect" statements still draft.

- 2026-12-11: Home services list: fixed preview photos never showing (CSS faded the img, script toggled the picture); added caption, mobile thumbnails; Kitchens row removed until a finished kitchen is photographed (re-add with its own photo). About: founders' portrait placeholder replaced by an on-brand line-drawing panel marked "portrait to follow" (illustration, not a photo of the founders); swap for the real portrait.
- 2026-12-11: Enquiry form wired: `worker/index.js` (Cloudflare Worker, serves `site/` and handles POST `/api/enquiry`) sends email via Resend; honeypot field, server-side validation, nothing stored, no third-party scripts. Cloudflare Turnstile deliberately not added yet (needs a Cloudflare script on the page; ask first). Works without JS via a form post and redirect. Destination email, sender domain and API key still to be supplied.
- 2026-12-11: Build generator retired; `site/` is edited directly. Reason: CLAUDE.md and START-HERE.md disagreed, and `npm run build` would overwrite direct edits (hero performance change, serve script). `tools/build_static.py` stays in git history.
- 2026-12-13: About, Home and 404 founders' copy written from facts confirmed for the founders (see `design/FOUNDERS-STORY.md`). Portrait is still an illustration; do not use AI or stock faces. The brass maker's plate idea is NOT used unless the founders confirm it exists.
- 2026-12-13: About page is now interactive (about.css/about.js, `?room=` preselect). Keep `.rev` reveal gated by `html.rv`; dim chapters via text opacity only (opacity on the whole `.ch` failed axe contrast).
- 2026-12-11: Launch scope cut from nine pages to five (Home, Work, Process, About, Contact). Reason: the studio has about twelve distinct finished projects and no kitchens; thin service pages would hurt trust and search.
- 2026-12-11: Photos straightened and colour-corrected; two TV screens blanked to a switched-off screen; hero rebuilt with a lights-on ramp. Reason: phone captures leaned and two screens showed third-party footage.
- 2026-12-11: Atelier Light replaces Palette C (Forest & Brass), which the client rejected as not premium enough. Reason: client goals are a premium look, a memorable first impression, a site that keeps people engaged, and a 2026 feel.
- 2026-12-10: (superseded) Palette C chosen.
- 2026-12-08: Video hero allowed, with still fallback on phones and reduced motion.
- 2026-12-03: Trust-first portfolio, not an award-style showpiece. Reason: the studio is two years old and needs proof.


## Update 2026-12-11: multi-page static build
- `site/` is the deploy-ready multi-page build (index, work/, process/, about/, contact/, 404). It replaces the hash-routed `prototype/` for production. `prototype/` stays as the design reference only.
- Self-hosted fonts (`site/fonts`), WebP srcset images with JPEG fallback, per-page title/description/canonical/OG, LocalBusiness JSON-LD (no invented phone/address), sitemap + robots.
- `site/` is edited directly (the generator `tools/build_static.py` was retired 2026-12-11, see Decisions log). `prototype/` is the design reference only and is no longer kept in step with `site/`.
- Accessibility rule kept: tag colour #7F4420 on light, #E0A070 on dark; buttons use #8F5428 (white text passes AA).
- Launch blockers are unchanged (see TRUST-AND-SHOOT-KIT.md and site/README-LAUNCH.md).


## Pack layout (starter)
- Docs moved: `design/DESIGN-SPEC.md`, `design/TRUST-AND-SHOOT-KIT.md`, `design/IMAGE-PLACEMENT-GUIDE.md`.
- Photos in `prototype/images` -> `npm run images` makes the WebP/JPEG sizes in `site/images`. There is no page build: edit `site/` directly. To launch, remove the `<meta name="robots" ...>` tag from every page.
- Serve with `npm run serve` (port 8099). Checks: `python3 tools/check_a11y.py` and `python3 tools/check_behaviour.py` (need `pip install playwright`, Chrome at /usr/bin/google-chrome or edit the path).
- First task for any session: read START-HERE.md.


## Brand (added v2.1, see CHANGELOG.md)
- Name is **Woodnest** (legal: Woodnest Studio Ltd). Logo kit in `brand/`; the site uses `site/brand/`. Regenerate with `python3 tools/make_logo.py`, then copy to `prototype/brand` and `site/brand`, and update the `<img>` tags in `site/` if file names change.
- Header uses the no-descriptor lockup; footer uses the full lockup. Do not use the old text logo ("Wood<b>nest</b>") anywhere.
- Source of truth for pages is `site/`; edit the HTML, CSS and JS there.


## Intro reveal (added v2.2, see CHANGELOG.md)
- First visit per session, Home only, about 1.15 s, never blocks input. Skipped for search-engine referrals, reduced motion, no-JS and repeat views. Do not make it longer than 1.5 s, add a progress bar, or show it on other pages. Use `wn-*` class names (the `.intro` class belongs to the Home facts section).
