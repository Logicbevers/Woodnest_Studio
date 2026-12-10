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

- Colours: plaster `#EDEAE3`, paper `#F6F4EF`, ink `#14120E`, muted ink `#5C574D`, line `#CFC9BC`, copper `#A5602F`, night `#0E0D0B`.
- Type: Newsreader (headings, light), Hanken Grotesk (body), DM Mono (small labels). Self-host, subset to Latin.
- Copper is for the main button, links and small details only. The dark film is the only dark moment above the footer and the closing call to action.
- No heavy scroll animation or 3D. Allowed motion: the hero film, image hover scale, a cursor label on cards, the services hover preview. All stops under `prefers-reduced-motion`.

## Hero film

- Muted, looping, 15 s, 1920x1080, MP4 plus WebM (about 3 MB each), poster image, still for phones, slow connections and reduced motion.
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

- [ ] Founders approve Atelier Light and the prototype
- [ ] Founders' story, portrait, exact experience wording, year founded
- [ ] 3+ client quotes with written permission; project names and boroughs
- [ ] Real filmed hero loop; finished kitchen photographs; day and night pair of one wall
- [ ] Original photo files (not WhatsApp-shrunk) for the best twelve
- [ ] Phone, email, areas covered, company number, address, enquiry destination
- [ ] Domain and hosting; privacy policy and cookie notice; Google Business Profile
- [ ] Budget bands, process wording and FAQ confirmed by founders

## Decisions log

- 2026-12-11: Home services list: fixed preview photos never showing (CSS faded the img, script toggled the picture); added caption, mobile thumbnails; Kitchens row removed until a finished kitchen is photographed (re-add with its own photo). About: founders' portrait placeholder replaced by an on-brand line-drawing panel marked "portrait to follow" (illustration, not a photo of the founders); swap for the real portrait.
- 2026-12-11: Enquiry form wired: `worker/index.js` (Cloudflare Worker, serves `site/` and handles POST `/api/enquiry`) sends email via Resend; honeypot field, server-side validation, nothing stored, no third-party scripts. Cloudflare Turnstile deliberately not added yet (needs a Cloudflare script on the page; ask first). Works without JS via a form post and redirect. Destination email, sender domain and API key still to be supplied.
- 2026-12-11: Build generator retired; `site/` is edited directly. Reason: CLAUDE.md and START-HERE.md disagreed, and `npm run build` would overwrite direct edits (hero performance change, serve script). `tools/build_static.py` stays in git history.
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
