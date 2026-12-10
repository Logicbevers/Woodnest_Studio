# Changelog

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
