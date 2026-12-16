# Hallmark audit: Woodnest Studio site

Date: 2026-12-17. Scope: `site/` (Home, Work, Rooms/stories, Process, About, Contact, Privacy, Cookies, Terms, 404) plus `css/` and `js/`. No project file was changed; this report is the only file written.

How it was run
- `sloplint.mjs site --genre editorial` (static tier, `--render` and `--before` not used because they write a `.hallmark/` folder). 19 files: 320 FAIL, 135 REFLEX, 30 WARN.
- Rendered checks of the 10 pages at 1440 x 900 and 390 x 844 in headless Edge: sideways scroll, image alt and size attributes, tap-target sizes, text under 11.5 px, hero above the fold at 1280 x 800 and 390 x 844, keyboard focus rings on 14 tab stops, reduced motion (running animations, video).
- Deliberately not flagged, as asked: `.tbc` markers, `noindex`, `woodnest.example`, drawings labelled "Illustration".

Read of the site (four lines)
- For: London homeowners with awkward rooms; one action, the brief at /contact/.
- Works and stays: real photography only, the drawing-sheet language, a clear single call to action, no invented proof.
- Reads as generated: very little. Mostly house-style clashes (see section B), all deliberate.
- Broken: nothing user-visible. No sideways scroll on any page at either width, one h1 per page, every image has an alt attribute, the hero headline and button fit above the fold at both sizes, 0 animations run under reduced motion and the hero video stays paused.

Most of the 320 "FAIL" count is not a defect. About 270 of them are the house-style rules (literal colours in CSS, tracked capitals, dashes, a stamp on line 1 of the CSS). Section A is the real work.

---

## A. Real defects (type a), ranked

**Status 2026-12-17: all 10 fixed** (see the decisions log in `CLAUDE.md`). Remaining 22 px links are inline links inside sentences, which WCAG 2.5.8 exempts.


| # | Where | Rule | Problem | One-line fix |
|---|---|---|---|---|
| 1 | `css/style.css:116` (`footer a{padding:3px 0}`), all pages | WCAG 2.2 target size (2.5.8, min 24 px) | Footer links render 20 to 22 px high (measured on every page at both widths; Home also has a 16 px link). | Give footer links `padding:6px 0` or `min-height:24px`. |
| 2 | `css/elevation.css:22` (`font:11px`), `css/brief.css:6` (.66rem), `brief.css:19` (.68rem), `brief.css:35` (.66rem), `css/style.css:66` (.66rem), `style.css:335` (.74rem), Contact drawing title block (10.56 px "Need / Room / Timing / Budget") | Project's own 12.5 px small-text floor (`.mono` fix, decisions log) | About a dozen small labels are 10.5 to 11.8 px, below the floor the project set after Lighthouse flagged `.mono`. | Raise each to `.78rem` (12.5 px). |
| 3 | `css/style.css:56` | 6a | Hero height `min(88vh,820px)` jumps when a phone's address bar hides. | `height:min(88svh,820px)`, keep `vh` as fallback line above. |
| 4 | `css/style.css:169`, `contact/index.html:23` (inline copy), `css/brief.css:47` | 10a | `transition: all` on the brief option tiles. | List the properties: `transition:background-color .2s,border-color .2s,color .2s`. |
| 5 | `css/brief.css:42` | 15 / 26a | `.opt.pt .im` transitions `outline` while `:focus-visible` sets it, so the focus ring fades in instead of appearing at once. | Transition only `border-color`/`transform` there, not `outline`. |
| 6 | `css/style.css:290`, `style.css:309` (card hover frames), `style.css:90` (.svc li a padding) | 10a / 10b | Hover effects animate `inset` and `padding`, which re-run layout. | Animate `transform` or `opacity` instead (a pseudo-element scaled with `transform`). |
| 7 | `css/style.css:201` (`#sendBtn[disabled]`), `style.css:251` (`.qs-arrow:disabled`) | 39a | Disabled state is shown by opacity alone. | Add `cursor:not-allowed` and a different fill or text colour as well. |
| 8 | All pages (no rule on `html`/`body`) | 34 | No `overflow-x: clip`. Not a live bug (no sideways scroll measured on any page at 1440 or 390 px) but nothing prevents a future one. `css/wall.css:3` uses `100vw` but on a `position:fixed` element, so it cannot cause scroll. | Add `html,body{overflow-x:clip}`. |
| 9 | `contact/index.html:18` and `:19` (`.brief` grid, `1.3fr` / `1fr`) | 50 | Bare `fr` tracks hold images, so a wide image can push a column past the container. Fine today; fragile. | Use `minmax(0,1.3fr)` and `minmax(0,1fr)`. |
| 10 | `404.html:83`, `index.html:91`, `privacy/index.html:22` | F1 (typographic quotes) | Straight apostrophes in prose ("we're", "ICO's"). | Use ’ in those three strings. |

Lint results checked and dismissed as false positives (do not act on these):
- 26a "no :focus-visible anywhere" on 10 pages: `css/style.css:23` has a global `:focus-visible{outline:2px solid var(--copper)}`. Measured on 14 tab stops: every one shows a 2 px solid ring.
- 62 "hidden at rest, needs a script": `html.rv`/`html.ab` are added by the page's own script, so with scripting off everything is visible (about.css:2 and :86 behave the same way). `.cursor-label` and `.rt-go` are hover affordances, not content.
- 27 "no reduced-motion fallback" on css files without a block: `css/style.css:31` is a global `*{animation:none!important;transition:none!important}` loaded on every page. Verified: 0 running animations and the hero video paused under reduced motion.
- 76 "`<img>` with no source": `#lbimg` is the lightbox image; `js/site.js:31` sets `src` and `alt` when it opens.
- Empty alt on `/stories/` and `/contact/` photos: Rooms images sit inside `.rm-frame` with `role="img"` and an `aria-label` that `stories.js` updates; Contact tile images are decorative beside a visible label.
- 76 / `design/index.html`: the redirect page, out of scope.

---

## B. House-style clashes that are deliberate brand choices (type b), grouped by rule

For you to keep or change. Counts are lint findings.

**48: literal colours past the token block (182).** `style.css` 74, `process.css` 42, `about.css` 27, `brief.css` 19, inline styles on 404/Home. Also contradicts `CLAUDE.md` ("no hard-coded colours elsewhere"), so this is the one house-style item worth fixing later by moving values into `:root`. Keep behaviour identical.

**67 and 54: labels in tracked capitals (35, plus the "Work" eyebrow at `work/index.html:28`).** Atelier Light sets labels in DM Mono capitals with letter-spacing (the drawing-sheet voice). Keep.

**64: monospace label voice (10).** Same decision: DM Mono is part of the brand, as `CLAUDE.md` says.

**63: arrows glued to link text and middle-dot meta strings (19)**, for example "All work →", "01 Wardrobes →" on Home and 404. Keep or change to plain labels.

**19: dashes in copy (10).** These are en dashes in numeric ranges ("Mon–Thu 09:00–17:30") and the contact line, which are correct typography. Keep.

**38i, 38ii, 38iii: italic word inside a roman heading (17 + 7).** Atelier Light emphasises one word in Newsreader italic in headings (`.hero h1 em`, `.ctaband h2 em`, `.close h2 em`, `.rm-head h2 em`). It is the studio's signature. Keep.

**20: no Hallmark stamp on line 1 of the CSS (5).** Not applicable: the site is not a Hallmark build.

**24b: spacing off a 4 px scale (96).** The CSS uses fluid `clamp()` and hand-set values. Keep.

**26b: no `:active` / `:disabled` styling (22).** Buttons have hover and focus; adding `:active` states would be polish. Optional.

**11: image hover scale (3).** Allowed by `CLAUDE.md` ("image hover scale"). Keep.

**29: glass panel on the Rooms nav, `css/stories.css:4`.** One `backdrop-filter`. Keep or use a solid plaster surface.

**3: three equal columns on About "values" (`about/index.html:22`).** Keep, or vary widths.

**58: word counts above 450.** Home 540, Process 628, Stories 455, Terms 914; Home h1 is 9 words. Terms and Process are meant to be text-heavy. Keep.

**25: short measures** (`about.css:37` 40ch, `process.css:44` 44ch, `stories.css:14` 42ch, `style.css:221` quotes 30ch). Deliberate narrow columns. Keep.

**F15: nine different column gaps** across sections. Optional tidy.

**49: long clickable labels (8)**, including the five Home process step links. Optional.

**41: `.band` has no text colour (`style.css:262`)**: unused CSS from the removed photo bands; safe to delete.

---

## C. sloplint results

Command: `node .claude/skills/hallmark/scripts/sloplint.mjs site --genre editorial --json`. Render tier: off.

| Tier | Count |
|---|---|
| FAIL (Floor) | 320 |
| REFLEX | 135 |
| WARN | 30 |
| Waived / answered | 0 |

Floor FAILs by gate: 48 literal colours 182; 67 tracked-caps labels 35; 63 arrows and dot strings 19; 38i italic in heading 17; 34 overflow-x 12; 26a focus-visible 10 (false positive); 19 dashes 10; 76 no-source img 10 (false positive); 62 hidden at rest 6 (false positive); 10a 5; 20 stamp 5; 7a pure white 2; 39a 2; 50 2; 6a 1; 15 1; 54 1.

After review, 10 real items remain (section A). Everything else is either a deliberate brand decision (section B) or a lint false positive (section A, last list).

No invented metrics, testimonials, logos, stock photos or AI imagery are suggested anywhere in this report.
