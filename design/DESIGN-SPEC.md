# Woodnest Studio: design spec (Atelier Light)

Reference: the clickable prototype in `prototype/` (open `index.html`; routes are `#home`, `#work`, `#work-wardrobes`, `#work-media`, `#work-studies`, `#work-libraries`, `#work-bedrooms`, `#process`, `#about`, `#contact`). Where this file and the prototype differ, ask. Replaces the Palette C spec.

## Idea

An architect's drawing sheet: hairline rules, mono dimension-style labels ("01 / The studio", "Sheet 02"), a title block over the hero film, large light serif headings, photography doing the work. One dark film opens a pale page.

## Colour tokens

| Token | Hex | Use |
| --- | --- | --- |
| --plaster | #EDEAE3 | Page background |
| --paper | #F6F4EF | Raised sections, cards, form fields |
| --ink | #14120E | Text, primary button, rules |
| --ink2 | #5C574D | Secondary text, mono labels |
| --line | #CFC9BC | Hairlines, borders, image placeholders |
| --copper | #A5602F | Primary call to action, links, hover, to-do markers |
| --night | #0E0D0B | Hero, closing call to action, footer |
| --copper-soft | #E7C9AE | Italic accent words on dark |

Contrast: ink on plaster and paper on ink pass AA. Copper `#A5602F` on plaster is for large text, buttons with paper text and small details only; do not use it for body text.

## Type

| Style | Font | Size | Notes |
| --- | --- | --- | --- |
| H1 | Newsreader Light | clamp(2.6rem, 6.4vw, 5.8rem) / 1.04 | -2% tracking, balance wrap, one italic phrase allowed |
| H2 | Newsreader Light | clamp(2rem, 4.2vw, 3.6rem) | |
| H3 | Newsreader Light | clamp(1.4rem, 2.2vw, 1.9rem) | |
| Body | Hanken Grotesk 400 | 17px / 1.6, max 62ch | Medium 500 for buttons |
| Label | DM Mono | 12px, uppercase, 9% tracking | Sheet labels, captions, facts |

Self-host Latin subsets. If fonts fail, fall back to Georgia and system sans.

## Layout

- Max width 1320, side gutter clamp(16px, 4vw, 56px), section padding clamp(56px, 9vw, 128px).
- Every section opens with a "sheet" row: 1px ink rule, mono label left ("01 / The studio"), mono label or link right. Numbers must be true (real order of sections).
- Hero: min(88vh, 820px), never taller. Film, gradient scrim, headline bottom-left, title block bottom-right (hidden under 900px), scroll cue.
- Home cards: three portrait 4:5 cards, middle one offset down on desktop.
- Work: CSS columns masonry (3, 2, 1), natural image ratios, filter chips, lightbox.
- Mobile: single column, sticky "Start your brief" button, menu button right.

## Components

- **Header:** wordmark "Wood*nest*" (italic "nest"), links Work, Process, About, outlined "Start a brief". Transparent over the hero, solid plaster with hairline after 60% of viewport scroll and on every other view.
- **Buttons:** primary ink fill (copper on hover); hero primary copper fill; ghost has a 60% paper outline on dark; line button for secondary on light.
- **Card:** image, hairline, title, mono "Project name · Borough" (placeholder until permitted), "View". Image scales 1.035 on hover over 0.9 s. A 76 px copper cursor label "View" follows the pointer on devices with hover.
- **Services index:** large serif rows with mono numbers; hover or focus swaps a sticky 4:5 preview image (desktop only).
- **Steps:** five columns with large copper serif numerals.
- **Quote card:** paper background, serif quote, mono name and area. Never publish without written permission.
- **Guided brief:** radio chips (ink fill when chosen), live summary panel, submit builds a copyable summary until the real destination exists.
- **Lightbox:** dark overlay, Prev/Next/Close, arrow keys and Escape, focus moves to Close.
- **To-do marker (`.tbc`):** dashed copper outline with tinted background and an uppercase note. Visible in builds until the content is real; toggle in the prototype.

## Motion

Only: hero film, image hover scale, cursor label, services preview fade, header solid transition, small hover nudge on service rows. Everything stops under `prefers-reduced-motion`; hero shows the poster only.

## Imagery

Follow IMAGE-PLACEMENT-GUIDE.md for every slot, size, focus point and alt text. Photos are Woodnest's real work, straightened and colour-corrected; never add filters, textures or overlays beyond the hero scrim.

## Accessibility and quality gates

- Visible focus (2px copper outline, 3px offset), real labels on every form control, `aria-pressed` on filter chips, `aria-current` on the active nav link.
- Lighthouse performance and accessibility check at 390 and 1440 before each release.


## Logo and header (v2.1)
- Mark: 48-unit square niche frame (2.2 unit stroke), five slats 3.6 wide with 2.9 gaps, 4th slat copper (#A5602F on light, #D9915A on dark).
- Wordmark: Newsreader 400, capitals, tracking .16em. Descriptor: DM Mono 500, tracking .2em, 72% opacity.
- Sizes: header 56 px high (42 mobile), footer 64 px, favicon 32 px minimum. Header bar 88 px. Hero has a top scrim so the logo stays legible on bright photos.
