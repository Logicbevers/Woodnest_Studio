# Changelog

## v4.0 - About page animation
- Hero drawing is now drawn by two lines that start at the outer edges and meet at the centre (two founders, one drawing), then the slats rise, copper last; "DS" and "GS" appear as signature initials. Plays once when it scrolls into view; "Replay drawing" button. The "Switch the lights on" button still works.
- "What to expect": three small scenes (a cabinet snapping into the room with W and H marks; LED strips drawing in and warming a niche; two doors closing with a handle and a check). Each plays once as it scrolls into view, staggered.
- A spirit level under the title: the bubble swings and settles dead centre in about 2.8 s; press it to replay.
- Reduced motion: everything shows finished, no movement, Replay hidden. Class `ab` on <html> (set in the head) gates the hidden start states, so without JS the page shows the finished drawings.
- axe contrast 0, no JS errors, no sideways scroll at 390 px. Backups: design/pre-about-v4/.

## v3.9 - Process and Design merged
- /process/ now holds both: the five-step process, then "Design your wall" (id #design), then the questions. Nav and footer label is "Process & design"; the separate Design link is gone from every page.
- "On site" photo section removed from the Process page (the images and clip stay in /images and /media, unused).
- /design/ is now a tiny redirect page to /process/#design (keeps old links and the #r= presets working). It is noindex and removed from sitemap.xml.
- All links to /design/ now point to /process/#design; the room links on Rooms open /process/#r=... and scroll to the tool.
- design.js: scoped to its own board, only writes the URL hash after the visitor changes something (so /process/ stays clean), scrolls to the tool when a preset link is opened.
- Backups: design/pre-merge-v3.9/. axe contrast 0 on all pages, no JS errors, no sideways scroll at 390 px.

## v3.8 - Site-wide rules: colour story, photo frame, one copper
- Section colours follow paper -> timber -> finished room: ivory + grid (studio, process), white gallery (work), dark walnut (what we make), warm clay (quotes), dark forest (closing call). Classes: .sec-grid, .sec-gallery, .sec-walnut, .sec-clay.
- Photo frame: a hairline mat outside the photo plus the same inside crop marks the Work cards already used, now also on the room preview, About, and Stories photos.
- One button copper (--cbtn #8F5428) for buttons and their hovers.
- Home work card 1 now asks for a larger image file (sizes 56vw) so it is no longer enlarged from the 480 px file.
- Room preview caption fade now spans the full photo width (a global paragraph max-width was cutting it short).
- axe contrast 0 on all 9 pages, no sideways scroll at 390 px, no JS errors. Backups: design/palette-before-v3.6/*-before-v3.8.*

## v3.7 - Home tidy-up
- Removed the "Pick a finish" teaser board from Home (the elevation animation and the Design page link remain).
- Merged the two photo blocks: the "Finished rooms" carousel is gone from Home; "Selected work" now ends with a link to more jobs on Instagram. The carousel code (strip.js) is no longer loaded on Home.
- Added a hero line under the buttons: "Designed, built and fitted in West London - Work comes by recommendation" (no new claims).
- Home is about 560 px shorter on desktop and 1,400 px shorter on phones. axe contrast 0, no JS errors.
- Backups: design/palette-before-v3.6/index-before-v3.7.html and style-before-v3.7.css.

## v3.6 - Colour refinement
- Page background changed from cool grey-green to warm ivory (#F2F0E4), cards and alternate sections lighter (#FAF8F0), sage sections greener (#D3DEC6), dark boards and footer a deeper forest green (#1B3226). Ink, copper and walnut unchanged.
- Footer small headings lightened so contrast passes on the deeper green. axe colour-contrast: 0 violations on all 9 pages, no JS errors.
- Backup of the previous files: design/palette-before-v3.6/ (copy back to revert).

## v3.5 — Home: "the wall that builds itself" (2026-12-16)
- A drawing-sheet margin (up to 96 px wide, left edge, screens 1400 px and wider, where the page margin has room; rebuilt to the real height on resize) fades in after the hero and draws a tall fitted unit as you scroll: floor line, stiles, top rail, five shelves, four slats (one copper), a door line and handle, then the lights come on near the footer. Tick marks show each section; a copper marker tracks your position.
- Under 1400 px (laptops at 1280 and 1366 included) it becomes a 3 px copper progress line on the left edge. Reduced motion: finished drawing, no marker, no scroll updates. No JS: nothing shown. Decorative only (`aria-hidden`).
- Files: `css/wall.css`, `js/wall.js` (Home only, `body[data-page="home"]`); Home links both. Uses transforms and opacity, one scroll listener throttled with requestAnimationFrame (no scroll-driven CSS, so older iPhones work).
- Checked with the real Home photos loaded at 1536, 1280 and 390 px: no JS errors, no horizontal scroll, axe contrast 0. First version (38 px) was too small to read at 1280 px, hence the 1400 px rule. Header glass raised to 98% opaque so content no longer smears behind it. Not yet: Lighthouse, real phone, other pages.

## v3.4 — Palette: sage + walnut (2026-12-16)
- New tokens in `css/style.css`: plaster #E6E8DF, paper #F1F2EB, sand #D5DAC9, ink #14180F, ink2 #4E5547, line #C1C8B3, night #1C2620 (deep green), small-text accent #7A5228 (walnut). Brand copper #A5602F and the logo files are unchanged.
- Hard-coded old colours replaced across CSS, JS and HTML (dark process/teaser boards now sit on green night).
- Drawing-sheet grid (4-5% ink, 32 px tiles, CSS only, no image) on page heads and the first Home section. Home sections 4 and 6 use paper for tonal rhythm.
- Originals backed up in `design/palette-before/` (restore by copying back).
- Fixed (pre-existing): Work page head had zero side padding, so the heading touched the screen edge below 1320 px.
- Checked: axe colour-contrast 0 on all nine pages. Not checked: Lighthouse, real photos against the new palette (photos were not staged), real phone.

## v3.3 — Home section 01: "Drawn for the room" (2026-12-16)
- Replaced the wardrobe photo beside the section 01 copy with a light, flat joiner's elevation drawing (wardrobe, media wall, library). It draws once (about 9 s in total) when scrolled into view, then stops on the library with a Replay button. Controls: three room buttons and Play/Pause/Replay.
- Reduced motion: no autoplay, still drawing, room buttons switch drawings instantly. No JS: the wardrobe drawing is static in the HTML.
- Generated by `tools/gen_elevation.mjs` (output pasted into `site/index.html`); styles `css/elevation.css`, script `js/elevation.js`.
- Labelled "Illustration · not a photograph". Dimension marks use W/H only, no invented sizes.
- Checked: axe 0, 390 px no horizontal scroll, no JS errors, reduced motion, tab switching. Not yet: Lighthouse, real-phone test.

## 2026-12-16 (v3.2): Home section 01 rebuilt
- Section 01 is now copy beside a real photo (wardrobes-g4) + a 'Try it' teaser: live slatted-niche illustration with finish buttons and light toggle, linking to /design/ with the choice carried over. No video here (hero already has one). Files: js/teaser.js, styles in css/process.css.

## 2026-12-16 (v3.1)
- Home section 01: removed the facts table (Founders, Based, Clients come by, Studio began). Copy now runs full width. Section to be redesigned (ideas given).

## 2026-12-14 (v3.0)
- Removed the 'Project name · Borough' placeholder captions from every photo card (Home, Work, 404) and the Work intro line about names and boroughs.

## 2026-12-14 (v2.9): image sharpening
- All photos in site/images (JPEG + WebP variants, except og image) lightly denoised and sharpened in place; same filenames and sizes. Originals saved in design/images-before-sharpen/ (restore by copying back). This improves perceived crispness only; it cannot add detail the source never had. Real fix: higher-resolution originals from the founders' phones/camera (not Instagram downloads).
- No stock or AI images used for Woodnest work.

## 2026-12-14 (v2.8): Home tidy-up
- Home 'In their words': the three client quotes are now HIDDEN (still in the markup) until each client approves the wording in writing. A to-do marker explains how to restore them.
- Home: 'Design your own wall' link under the journey and a 'Design your wall' button in the closing band.

## 2026-12-14 (v2.7): Rooms in detail
- New page `/stories/`: five rooms (wardrobes, media walls, studies, libraries, bedrooms), each a sticky scroll of the existing REAL photographs with their descriptive captions, sticky room nav, per-room CTAs (brief, Design, Work). Footer link + sitemap. Files: stories/index.html, css/stories.css, js/stories.js.
- Photos are not attributed to any named client (we do not know which job each belongs to). Named project stories need the founders' facts + client permission. No AI-generated images anywhere on the site.
- Checked: axe 0, no broken images, 390px no overflow, no-JS shows every photo inline.

## 2026-12-14 (v2.6): Design your wall
- New page `/design/` (nav + footer + sitemap on every page): pick room, front (doors/slats/open shelves), finish, width, light; live isometric drawing; 'Show measurements'; 'Surprise me'; shareable URL hash. 'Start a brief with this' opens /contact/ with the room preselected and the choices prefilled in Notes (`?room=&cfg=` handled in site.js). Files: design/index.html, css/design.css, js/design.js.
- Finish names (Walnut, Oak, Painted grey, Painted white) are a draft: founders confirm what is offered. Labelled 'Illustration, not a photograph'.
- Checked: axe 0, no JS errors, 390px no overflow, hash restore and contact prefill work.

## 2026-12-14 (v2.5): contrast + Home journey
- Illustration restyled for contrast: dark board, light cabinet, walnut slats, bright copper light.
- Home section 04 'How a project runs' is now interactive: same illustration + 5 icon tabs, autoplay while in view (stops on hover, focus or click; off for reduced motion). Uses process.css / process.js.
- NOTE: Home section 05 'In their words' shows three client quotes that were only DRAFTS for client approval. Do not publish until each client has approved the wording in writing.

## 2026-12-14 (v2.4): Process page
- `/process/` steps replaced by a sticky isometric illustration that builds through 5 stages (brief sketch, measured wireframe, agreed finishes, exploded build, lit finish) with a line icon per step and a 01-05 jump control. Files: `site/css/process.css`, `site/js/process.js`. Labelled 'Illustration, not a photograph'. Step wording unchanged (still draft). Fixed mobile sideways scroll from the On-site gallery grid.
- Checked: axe 0, 390px no overflow, no JS errors, no-JS shows steps + icons.

## 2026-12-14
- Brief form: added "Home temple (mandir)" room option. Not added to the About room explorer yet: no real home-temple photos on file (do not use a stand-in image). Kitchen option already existed.

## 2026-12-13 (v2.3): interactive About page
- `/about/` rebuilt as a scroll experience: numbers band (about 10 yrs, about 2 yrs, 5 room types; count-up), 4-chapter sticky-image story (IntersectionObserver; per-chapter inline images on mobile), room explorer "What would you like drawn?" (5 buttons, crossfading real photos, links to `/contact/?room=<type>` and `/work/#<cat>`), "Switch the lights on" toggle on the founders drawing, closing CTA band with Instagram link.
- New files: `site/css/about.css`, `site/js/about.js` (About only). `site/js/site.js`: `?room=` preselects the brief's `type` radio.
- Progressive enhancement: reveal hidden only when JS adds `html.rv`; reduced motion shows everything, no animation; no-JS shows all content.
- Facts used are only the confirmed ones (about 2 yrs, roughly 10 yrs hands-on, five room types, recommendation-led). No quotes, boroughs, kitchens or invented claims. `.tbc` markers for founders' words/portrait kept.
- Checked: axe 0 violations, 390px no horizontal scroll, no JS errors. Not committed.

## 2026-12-13: founders' story
- About: replaced the story placeholder with approved copy (about two years old, roughly ten years hands-on in interior design, one home / one brief); optional slot kept for the founders' own words; to-do tag now asks to confirm "each or combined". Drawing caption no longer says "Illustration"; screen-reader label no longer mentions a future portrait. Added `.founders-sheet img` CSS so a real photo drops in at 4:5.
- Home and 404: the "founders' own paragraph" placeholder replaced with a short factual paragraph linking to About.
- New `design/FOUNDERS-STORY.md`: facts used, final copy, what was left out and why, five prompts for the founders' own words, portrait brief and the exact swap-in snippet.
- Not done (needs the founders): the real portrait, their own words on why they started, exact experience wording.

## 2026-12-11 (v2.2): intro reveal
Short brand reveal on first visit. It is part of the page, not a loader that waits for anything.

**What it does:** a plaster-white cover shows the logo mark; five slats rise, the copper one lights, WOODNEST fades in, then the cover slides up to reveal the hero. About 1.15 s in total. Pure CSS animation, so it ends by itself.

**When it plays:** Home page only, first visit per browser session (sessionStorage key `wn-intro`).
**When it is skipped:** returning pages in the same session; visitors arriving from Google, Bing, DuckDuckGo, Yahoo, Ecosia, Baidu or Yandex (avoids Google's intrusive-interstitial rule); users with `prefers-reduced-motion`; no-JavaScript visitors (the overlay is hidden by default). Any click, key press, wheel or touch ends it at once. The overlay never blocks input (`pointer-events:none`) and is `aria-hidden`.

**Where (for review):**
- `prototype/index.html`: (1) `<script id="wn-intro-boot">` at the end of `<head>` decides whether to play and adds `wn-on` / `wn-skip` classes on `<html>`; (2) CSS block "intro reveal (v2.2)" in the first `<style>` after `<body>` (classes `.wn-intro`, `.sl`, `.lit`, `.word`; keyframes `wnSlat`, `wnLit`, `wnFade`, `wnOut`); (3) overlay markup `<div class="wn-intro" id="wn-intro">` as the first child of `<body>`.
- `tools/build_static.py`: for the Home page only, copies the boot script into `<head>` and the overlay into the start of `<body>`; also restores `viewBox` case on inline SVGs (HTML parser lowercases it).
- `site/index.html` (generated): contains the boot script and overlay. Other pages do not.
- `site/css/style.css` (generated): contains the `.wn-intro` rules.
- Class names are `wn-*` on purpose: the Home page already has a `.intro` section (facts + paragraph), and an earlier attempt that reused `.intro` broke the layout.

**Checks after the change:** axe-core 0 violations on all 5 pages; no console errors; scenarios verified (plays on first visit, not on second Home view, not on /work/, skipped with Google referrer and reduced motion, ends on key press, hidden without JavaScript). Lighthouse on Home with the intro active: performance 96, accessibility 100, best practices 100; LCP 2.8 s; SEO 69 only because pages are still `noindex` (100 with `npm run launch-build`).

**Tuning:** length is the 1.15s in `.wn-on .wn-intro` and the 1500 ms safety timeout in the boot script. To turn it off entirely, delete the `wn-intro-boot` script (the overlay then never shows).

## 2026-12-11 (v2.1): logo and brand
**New**
- `brand/`: full brand kit (SVG + PNG): horizontal, header, stacked, mark, favicon, Instagram avatar, README with usage rules.
- `tools/make_logo.py`: regenerates all logo files (wordmark converted to outlines from Newsreader; descriptor from DM Mono).
- `site/brand/` and `prototype/brand/`: logo files used by the pages (+ `apple-touch-icon.png`).

**Changed**
- Header logo: text "Wood*nest*" (about 22 px high) replaced by mark + WOODNEST wordmark, 56 px high desktop / 42 px mobile. Two images swap with scroll: `on-hero` (light) and `on-solid` (dark).
- Header height 68 px to 88 px; offsets updated (`.pagehead`, `.pad-top`, mobile nav `inset`). Soft dark gradient behind the header over the hero (`.hdr:not(.solid)::before`).
- Footer: full lockup with "STUDIO · BESPOKE JOINERY" at 64 px high.
- Favicon: SVG mark (`/brand/favicon.svg`) plus apple-touch icon, replacing the inline "W" data URI.
- `tools/build_static.py`: rewrites `src="brand/` to `/brand/`; new icon links.

**Checks after the change:** axe-core 0 violations on all 5 pages; no console errors; no sideways scroll at 390 px; filter, lightbox and form still work.

**Brand rules**
- Mark: framed niche, five slats, one lit copper slat. Wordmark: WOODNEST, tracked capitals. Never recolour the lit slat, stretch, add effects or change typeface.
- Header version has no descriptor (too small to read); footer and print use the full lockup.

## 2026-12-11 (v2.0): multi-page static site
Five static pages, self-hosted fonts, WebP images, SEO tags, sitemap, FAQ draft. Lighthouse 94 to 100.

## v4.1 - Start a brief
- Header "Start a brief" button: outline draws itself once ~2 s after load (desktop), fills copper once the header is solid. Not on the contact page; reduced motion shows it finished.
- Contact page: fixed layout bug (stray closing div pushed "Your brief so far" under the form), added 4-step progress ruler, live elevation drawing that builds from the choices (W/H marks only, no invented sizes), animated "sent" state with next steps (no reply times) and WhatsApp link.
- New files: css/brief.css, js/brief.js. Backups: design/pre-brief-v4.1/.

## v4.2 - Start a brief, livelier
- "What do you need?" options are photo tiles (real photos; drawing tiles for mandir, kitchen, other until real photos exist) with copper select frame and drawn tick.
- Hero photo on the right that swaps with the chosen need. Drawing moved to a larger dark board with a drawing-sheet title block (Sheet, Date, Need, Room). Studio photo strip linking to Instagram before the footer. Backups: design/pre-brief-v4.2/.
- Removed the hero photo from the brief page (v4.2 follow-up, user feedback).

- v4.3 footer redesign was built and then reverted at the user's request (backups kept in design/pre-footer-v4.3/ is the pre-footer state; the footer is back to the original).

## v4.4 - Footer, restrained
- Footer: Instagram handle button and WhatsApp icon replace the lone Follow link, new Rooms we build column, large wordmark cropped cleanly, copyright and privacy bar. No photos, no new to-do markers. Backups: design/pre-footer-v4.4/.

- Opening hours added (Mon to Thu 09:00 to 17:30, Fri 09:00 to 17:00) to the footer, the contact page and the Home page structured data. Hours confirmed by the user.

## v4.5 - Legal pages
- New /terms/ and /cookies/ pages (plain-English drafts with to-do markers for facts the founders must supply; solicitor review before launch). Privacy page renamed Privacy policy and points to the cookie page. Footer bar links all three. Cookie page reflects what the site really does (no cookies; one session-storage flag for the intro).

- Terms Part B: wording written for supply, changes, payment, timing, access, cancellation (14-day right and made-to-measure exemption), delivery, faults and complaints. Only genuine business choices (deposit %, lead time, aftercare, VAT, dispute scheme) stay as to-do markers. Solicitor check still required.

## v4.6 - Kitchens added
- Home "What we make": new item 06 Kitchens with a real photo (black kitchen with island and pendants), wired to the hover preview and caption. Lede, meta description and JSON-LD mention kitchens.
- Work page: Kitchens filter chip plus three real kitchen photos; filter list in js/site.js includes kitchens.
- Start-a-brief: the Kitchen tile now uses a real photo instead of the drawn tile.
- Photos 2 and 3 were taken before the jobs were finished; replace when finished shots exist. Hero video not changed.

## v4.7 - Kitchens: new film and sharper hero photo
- New kitchen film on the Work page (Kitchens filter): 20 s walk-through of a white gloss kitchen with brass handles and island, trimmed from the 13 Dec clip, muted, click to play, with a poster (about 1.7 MB mp4 / 1.0 MB webm).
- Black island kitchen re-cut from the full-resolution original (3024x4032) for the Work grid, Home "What we make" and the brief tile.
- Media sorted by date from "Picture and videos": 28 files from 19 Dec, 8 of them duplicates of the 1 Dec batch; only 2 are kitchens. The navy kitchen photo is left out (bare plaster splashback).
- Kitchens now has 9 items: the film, 4 photos (black island, grey marble, light grey, navy and white) and 4 stills pulled from the film (island, curved end, fridge wall, brass drawers). Stills are 720 px wide, so they are softer than the photos; replace with proper photos when available.
- Three more Kitchens items (12 in total): a pendant-light detail cut from the full-resolution black kitchen photo, and two more stills from the film.
