# Woodnest: where every image goes

Every file in `site/` is already cut to the right shape, colour-corrected and sized. Drop it in the slot named here. Do not re-crop in CSS beyond what's shown.

## House rules (read once)

- Use `<img>` with the exact `width`/`height` below (stops layout jump) and `loading="lazy"` for everything except the first visible image on a page.
- CSS for every image: `width:100%;height:auto;object-fit:cover;`. If a layout ever needs a different shape on mobile, change the shape with `aspect-ratio` and move the focus with `object-position`; the focus point of each image is listed.
- One photo appears once per page. The hero film already uses 5 photos (sage study, panelled fireplace, walnut library, travertine wall, grey wardrobes), so the Home page below the hero uses *different* photos.
- No project names, places, materials or client claims go under a photo until the founders give them. Use the alt text below and leave the caption blank.
- Photos are the founders' real work. Never mix in stock or AI images.

## Page-by-page

### Home

| File | Slot | Size | Focus (x,y) | Alt text |
|---|---|---|---|---|
| `site/home/work-1-media-backlit-stone.jpg` | Home > Selected work, card 1 of 3 | 1200×1500 (4:5), 211 KB | 50%, 50% | Backlit stone-panel media wall with open shelving |
| `site/home/work-2-loft-led-niche.jpg` | Home > Selected work, card 2 of 3 | 1200×1500 (4:5), 232 KB | 50%, 45% | Loft wardrobe with an LED-framed niche and drawers |
| `site/home/work-3-dark-loft-wardrobes.jpg` | Home > Selected work, card 3 of 3 | 1200×1500 (4:5), 157 KB | 42%, 50% | Dark grey fitted wardrobes under a sloped loft ceiling |
| `site/home/service-wardrobes.jpg` | Home > Services strip, tile 'Wardrobes' | 959×1199 (4:5), 151 KB | 50%, 50% | Fitted loft wardrobes with mirrored doors and drawers |
| `site/home/service-media-walls.jpg` | Home > Services strip, tile 'Media walls' | 1200×1500 (4:5), 208 KB | 74%, 50% | Slatted media wall with lit shelving |
| `site/home/service-bedrooms.jpg` | Home > Services strip, tile 'Bedrooms' | 1200×1500 (4:5), 219 KB | 62%, 50% | Bedroom with padded headboard, lit mirror and fitted wardrobe |
| `site/home/service-libraries.jpg` | Home > Services strip, tile 'Libraries & shelving' | 1200×1500 (4:5), 206 KB | 50%, 50% | Walnut and white shelving wall with LED strips and base cupboards |
| `site/home/social-1.jpg` | Home > Instagram strip, tile 1 | 1200×1200 (1:1), 127 KB | 62%, 50% | Fitted wardrobe beside a lit open shelf column |
| `site/home/social-2.jpg` | Home > Instagram strip, tile 2 | 1200×1200 (1:1), 198 KB | 50%, 45% | Sliding wardrobe doors with a mirrored centre panel |
| `site/home/social-3.jpg` | Home > Instagram strip, tile 3 | 958×958 (1:1), 94 KB | 50%, 38% | Shaker-style wardrobes with a built-in desk |
| `site/home/social-4.jpg` | Home > Instagram strip, tile 4 | 1200×1200 (1:1), 126 KB | 50%, 50% | Walnut slat TV wall with floating cabinet |
| `site/home/social-5.jpg` | Home > Instagram strip, tile 5 | 1200×1200 (1:1), 193 KB | 50%, 35% | Tall wardrobe with a lit open shelf column |
| `site/home/social-6.jpg` | Home > Instagram strip, tile 6 | 1200×1200 (1:1), 131 KB | 50%, 50% | Floating media unit with walnut slat panels |

### Wardrobes

| File | Slot | Size | Focus (x,y) | Alt text |
|---|---|---|---|---|
| `site/wardrobes/header.jpg` | Wardrobes page > page header (full width) | 2243×1261 (16:9), 238 KB | 50%, 40% | Dark grey fitted wardrobes under a pitched ceiling |
| `site/wardrobes/g1-sloped-mirror.jpg` | Wardrobes > gallery, row 1 wide | 1542×1028 (3:2), 188 KB | 50%, 50% | Sloped-ceiling wardrobes with drawers and tall mirrored doors |
| `site/wardrobes/g2-loft-niche.jpg` | Wardrobes > gallery, row 1 portrait | 1200×1500 (4:5), 232 KB | 50%, 45% | Wardrobe with LED-framed niche and drawer unit |
| `site/wardrobes/g3-sliding-shaker.jpg` | Wardrobes > gallery, row 2 portrait | 1200×1500 (4:5), 265 KB | 50%, 50% | Shaker-style sliding wardrobe with a mirrored centre door |
| `site/wardrobes/g4-oval-mirror-shelves.jpg` | Wardrobes > gallery, row 2 wide | 1636×1091 (3:2), 159 KB | 60%, 55% | Grey wardrobe with half-moon handles beside lit open shelves and an oval mirror |

### Media walls

| File | Slot | Size | Focus (x,y) | Alt text |
|---|---|---|---|---|
| `site/media-walls/header.jpg` | Media walls page > page header | 1934×1087 (16:9), 330 KB | 50%, 45% | Panelled media wall with marble TV niche and fireplace |
| `site/media-walls/g1-cream-brass-glass.jpg` | Media walls > gallery, row 1 wide | 1397×931 (3:2), 150 KB | 50%, 50% | Cream media wall with brass-edged glass display cabinets |
| `site/media-walls/g6-cream-night.jpg` | Media walls > gallery, row 1 wide (pair with g1) | 1564×1042 (3:2), 192 KB | 50%, 50% | The same cream media wall with LED underglow |
| `site/media-walls/g2-backlit-stone.jpg` | Media walls > gallery, row 2 portrait | 1200×1500 (4:5), 223 KB | 50%, 50% | Media wall with backlit stone panel and shelving |
| `site/media-walls/g3-walnut-slat-floating.jpg` | Media walls > gallery, row 2 wide | 1800×1200 (3:2), 188 KB | 50%, 50% | Walnut slat TV wall with floating cabinet |
| `site/media-walls/g4-walnut-slat-portrait.jpg` | Media walls > gallery, row 3 portrait | 1200×1500 (4:5), 159 KB | 50%, 50% | Walnut slat media wall seen from an angle |
| `site/media-walls/g5-lit-slat-shelves-detail.jpg` | Media walls > detail strip | 1200×1600 (3:4), 212 KB | 76%, 50% | Lit slatted shelving beside a media wall |

### Studies

| File | Slot | Size | Focus (x,y) | Alt text |
|---|---|---|---|---|
| `site/studies/header.jpg` | Studies page > page header | 1999×1124 (16:9), 319 KB | 50%, 50% | Sage green study unit with oak slats and lit shelves |
| `site/studies/g1-grey-lit-desk.jpg` | Studies > gallery, row 1 wide | 1800×1200 (3:2), 181 KB | 45%, 45% | Grey wardrobes with built-in desk and lit shelves |
| `site/studies/g2-tall-lit-column.jpg` | Studies > gallery, row 1 portrait | 1200×1500 (4:5), 248 KB | 50%, 40% | Tall wardrobe with lit open shelf column and desk |
| `site/studies/g3-shaker-desk.jpg` | Studies > gallery, row 2 wide | 1266×844 (3:2), 114 KB | 50%, 40% | Shaker wardrobes with built-in desk |

### Libraries & shelving

| File | Slot | Size | Focus (x,y) | Alt text |
|---|---|---|---|---|
| `site/libraries/header.jpg` | Libraries & shelving page > page header | 1823×1025 (16:9), 313 KB | 50%, 40% | Walnut library shelving wrapping a corner with LED strips |
| `site/libraries/g1-walnut-led-shelving.jpg` | Libraries > gallery, row 1 portrait | 1200×1500 (4:5), 206 KB | 50%, 50% | Walnut and white shelving wall with lit niches |
| `site/libraries/g2-travertine-wine.jpg` | Libraries > gallery, row 1 wide | 1800×1200 (3:2), 315 KB | 50%, 50% | Light stone-look living wall with wine shelving and lit niches |
| `site/libraries/g3-orchid-detail.jpg` | Libraries > detail tile | 899×899 (1:1), 145 KB | 24%, 42% | Lit shelf with orchid in front of slatted panel |

### Bedrooms

| File | Slot | Size | Focus (x,y) | Alt text |
|---|---|---|---|---|
| `site/bedrooms/header.jpg` | Bedrooms page > page header | 1832×1030 (16:9), 213 KB | 60%, 50% | Bedroom with padded headboard, lit mirror and fitted wardrobe |
| `site/bedrooms/g1-sliding-shaker.jpg` | Bedrooms > gallery, portrait | 1200×1500 (4:5), 265 KB | 50%, 50% | Sliding shaker wardrobe doors with mirror |
| `site/bedrooms/g2-oval-mirror.jpg` | Bedrooms > gallery, wide | 1636×1091 (3:2), 159 KB | 60%, 55% | Wardrobe with lit shelves and oval mirror |

### Process

| File | Slot | Size | Focus (x,y) | Alt text |
|---|---|---|---|---|
| `site/process/on-site-1-slat-wall.jpg` | Process > step 'On site', image 1 | 1348×899 (3:2), 146 KB | 50%, 35% | Slatted media wall being installed |
| `site/process/on-site-2-wardrobe-fit.jpg` | Process > step 'On site', image 2 | 1032×688 (3:2), 135 KB | 50%, 35% | Wardrobe doors fitted with patterned panels |
| `site/process/on-site-3-doorway.jpg` | Process > step 'On site', image 3 | 903×1128 (4:5), 171 KB | 50%, 50% | Slatted wall panel with round backlit mirror |
| `site/process/on-site-4-kitchen.jpg` | Process > step 'On site', image 4 | 1218×812 (3:2), 158 KB | 60%, 45% | Kitchen being fitted |

### Contact

| File | Slot | Size | Focus (x,y) | Alt text |
|---|---|---|---|---|
| `site/contact/side-image.jpg` | Contact page > beside the enquiry form (desktop only; hide on mobile) | 1200×1500 (4:5), 248 KB | 50%, 40% | Fitted wardrobe with lit shelf column |

### Share image

| File | Slot | Size | Focus (x,y) | Alt text |
|---|---|---|---|---|
| `site/social/og-1200x630.jpg` | <head> og:image / link-preview share image | 1200×630 (1.91:1), 115 KB | 50%, 50% | Sage green study unit with oak slats |

## Layout notes per page

- **Home order:** hero film → 'Selected work' (3 portrait cards, 4:5) → services strip (4 tiles, 4:5, a 5th 'Kitchens' tile is added when a finished kitchen is shot) → founders block → Instagram strip (6 squares) → enquiry call-to-action.
- **Service pages:** header image full width, then a gallery in alternating rows: wide (3:2) with portrait (4:5) side by side, then a thin detail strip. 4 to 6 images per page is enough; do not pad.
- **Media walls:** show g1 and g6 side by side as a pair (same wall, day/night).
- **Process page:** these four are labelled 'On site' and shown smaller (half-width) than the portfolio. They show real work in progress, so keep them clearly separate from finished-work galleries.
- **Contact:** show the side image only above 900 px wide.

## Not used, and why

| Photo | Reason | What would fix it |
|---|---|---|
| Sky News TV wall (`photo-24ff771f`) | Identifiable people on the TV screen | Reshoot with the TV off, or blank the screen like the two walnut-slat walls |
| Blue flame media wall (`photo-13295252`) | TV shows a person | Only the right-hand lit shelving is used (cropped) |
| Sliding wardrobe with mirror (`sliding-wardrobe-mirror`) | Photographer reflected in the mirror | Reshoot from an angle, or retouch |
| White fretwork wardrobe (`white-fretwork-mirror-wardrobe`) | Two people reflected | Only the left doors are used (cropped) |
| Kitchen with grey marble island | Floor protection, cardboard, personal items | Reshoot finished and tidy |
| Puja/Om unit (`photo-e70328a0`) | Religious unit in a client's home | Written client permission |
| Hallway cupboards | Plain, adds little | Keep as spare |

## What was done to the photos

- Verticals were straightened (phone wide-lens lean corrected, which trims the sides of each photo a little).
- Gentle white-balance, shadow lift, light contrast and sharpening. Warm LED glow is kept on purpose. Colours were not repainted and no objects were added or removed.
- The TV screens in the two walnut-slat wall photos were changed to a switched-off black screen (they showed skydiving and camping footage). Everything else in those rooms is untouched.
- Several phone photos were shrunk by the sender's app before they reached me, so a few images are small (about 900 to 960 px wide): `home/service-wardrobes`, `home/social-3` and `process/on-site-3-doorway`. They look fine at card size, but ask the founders to send the originals as files, not through WhatsApp photo sharing.

## Shots still needed to fill gaps

A finished kitchen (wide + one detail), a Kitchens-page header, a day/night pair of one wall from a fixed spot, the founders at work, a workshop bench shot, close-ups of handles and joints.
