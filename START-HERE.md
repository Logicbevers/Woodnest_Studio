# Woodnest: start here

Everything needed to continue in Claude Code. The site already works (`site/`). Your job in Claude Code is to finish content, wire the form, and deploy.

## 1. Set up (2 minutes)
```
mkdir woodnest && cd woodnest      # unzip this pack into it
git init
npm install                         # axe-core + lighthouse (for checks only)
npm run serve                       # http://localhost:8099
```
Then run `claude` in that folder. It reads `CLAUDE.md` automatically.

## 2. Folder map
| Path | What it is |
|---|---|
| `CLAUDE.md` | Project brief and rules for Claude Code (design, trust rules, decisions) |
| `design/DESIGN-SPEC.md` | Colours, type, spacing, components |
| `design/TRUST-AND-SHOOT-KIT.md` | What to collect from the founders, quote request wording, phone-shoot guide |
| `design/IMAGE-PLACEMENT-GUIDE.md` | Which photo goes where, with focus points and alt text |
| `prototype/` | Design source: single-page version with all copy, images and JS |
| `site/` | Deploy-ready multi-page site (generated). Deploy this folder |
| `brand/` | Logo kit: SVG + PNG, Instagram avatar, usage rules |
| `CHANGELOG.md` | What changed in each version |
| `tools/make_images.py` | Makes WebP/JPEG sizes from `prototype/images` |
| `tools/build_static.py` | Builds `site/` pages, CSS, SEO tags, sitemap from `prototype/` |
| `tools/check_*.py` | Accessibility and behaviour checks (need Playwright + Chrome) |

## 2b. What's new
See `CHANGELOG.md` (latest: logo and brand kit, v2.1). Tell Claude Code: *"Read CHANGELOG.md and CLAUDE.md, then confirm the logo, header and footer match the changelog."*

## 3. Prompts to paste into Claude Code, in order
**A. Orient**
> Read CLAUDE.md and design/*.md. Run `npm run serve`, open the site, and tell me what is still marked to-do (the dashed copper tags) and what blocks launch. Don't change anything yet.

**B. Move to a real project**
> Convert this into a proper project: keep it plain HTML/CSS/JS (no framework). Make `site/` editable directly (stop generating it from the prototype), keep `tools/make_images.py` for new photos, add a .gitignore, and commit. Re-run axe and Lighthouse after and report scores.

**C. Wire the enquiry form** (tell it where to send: Formspree, Resend, or email)
> The brief form on /contact/ only builds a summary. Connect it to [YOUR CHOICE] with validation, a honeypot field, a success/error state, and no third-party scripts. Keep it working without JS as a plain mailto fallback.

**D. Fill content** (after founders reply)
> Here are the founders' answers: [paste]. Replace the matching to-do markers (project names, boroughs, FAQ, About story, contact details). Remove each marker only when real text replaces it. Never invent quotes, numbers, awards or addresses.

**E. Launch**
> Set the real domain `[domain]` everywhere (canonical, OG, sitemap, robots, JSON-LD), switch off noindex, hide the to-do toggle, add privacy and cookie pages, deploy to [Vercel/Netlify/Cloudflare Pages], then run Lighthouse on the live URL.

## 4. Rules that must not break
- Only real Woodnest photos and film. No AI or stock images of "their work" (UK advertising rules).
- No invented reviews, awards, prices, years or addresses.
- Excluded photos (reflections of people, Sky News TV, puja unit) stay out. See the placement guide.
- Quotes and the puja unit need the client's written permission.

## 5. Quality bar already met (keep it)
axe-core 0 violations on all pages. Lighthouse 94 to 100 on every category. Re-run after any change.
