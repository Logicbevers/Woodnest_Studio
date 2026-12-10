# Changelog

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
