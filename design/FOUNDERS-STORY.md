# Founders' story and portrait

Status 2026-12-13. Copy is live on About, Home and 404 (`site/about/index.html`, `site/index.html`, `site/404.html`). The portrait is still an illustration until a real photo exists.

## Facts used (all confirmed by Nitin for the founders, Dec 2026)
- Founders: Dharmpreet Singh and Gurkirat Singh.
- Studio is about two years old.
- About ten years of hands-on experience in interior design (field confirmed; "each or combined" still open, so the wording says "roughly ten years" and carries a to-do tag).
- Work comes through recommendation.

## Copy now on the site
**About, story column**
> Dharmpreet and Gurkirat set up Woodnest about two years ago, after roughly ten years working hands-on in interior design. The studio is the way they wanted to do that work: one home, one brief, and every piece designed for the room it will live in.
>
> We make wardrobes, media walls, studies, libraries and bedrooms. Clients find us through people they trust, which is why the finish matters to us more than the sales page.

**Home (below the facts block) and 404**
> Woodnest began about two years ago, when Dharmpreet Singh and Gurkirat Singh set up their own studio after roughly ten years working hands-on in interior design. Every piece starts with one home and one brief. Meet the founders.

**Short line (Instagram bio, footer)**
> Two years old. A decade of craft. Designed exclusively, crafted in West London.

**Instagram caption (founders post)**
> Woodnest is two years old. Dharmpreet and Gurkirat have roughly ten years of hands-on interior design behind them. Every wardrobe, media wall and study is designed for one home and crafted in West London. Our work finds us by recommendation, and we are grateful for every introduction.

## Deliberately left out
- **Brass maker's plate with monogram.** It came from an early draft idea. Nothing says Woodnest makes one. Add it only if the founders confirm it exists.
- **Kitchens.** Offered by the studio, but no finished kitchen is photographed and the Home services list already hides the row. Add it back with its own photo.
- **Why they started.** Nobody has said. Not invented. A tagged slot on About asks for two or three sentences in their own words.
- **Quotes, "fitted by the founders", timescales.** Not stated anywhere (see CLAUDE.md).

## Founders' own words (optional, best proof on the page)
Ask each founder to answer by voice note, then use their words with light edits:
1. What were you doing before Woodnest, and what made you start your own studio?
2. What does a good finish look like, in one sentence?
3. What is the part of a project you enjoy most?
4. What do clients usually say when you hand a room over?
5. What would you never compromise on?
Rules: keep first person, keep their phrasing, no invented quotes, nothing they have not said. Put the result in place of the tagged paragraph on About (and in the Home paragraph if they prefer).

## Portrait brief
- **Who/what:** both founders together, at work or standing by a finished piece in a real client room (client's written permission) or the workshop.
- **When/light:** daylight, window light from the side, no flash, no filters.
- **Frame:** portrait 4:5, shot at 2400 x 3000 px or more, phone is fine (hold it vertical, lens clean, shoot a few dozen).
- **No** AI-made, stock or edited faces. Real photo only.
- **File:** `site/images/about/founders-portrait.jpg` (JPEG, under 400 KB after export; also make a 1200 px WebP).
- **Swap in:** replace the whole `<svg ...>...</svg>` inside `<figure class="founders-sheet">` on `site/about/index.html` with:
```html
<img src="/images/about/founders-portrait.jpg" width="1200" height="1500" alt="Dharmpreet Singh and Gurkirat Singh fitting a wardrobe in a West London home" loading="lazy">
```
(write the alt text from the real photo), then change the caption's to-do tag text and re-run `python3 tools/check_a11y.py`. The `.founders-sheet img` rule already sets 4:5 cropping.
