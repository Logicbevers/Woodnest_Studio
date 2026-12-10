# Paste this into Claude Code to bring it up to date

> Read CHANGELOG.md, CLAUDE.md and design/DESIGN-SPEC.md. Versions 2.1 and 2.2 added the logo and brand kit, and a short intro reveal on Home (see CHANGELOG.md for exact locations). 2.1 added the logo and brand kit (`brand/`, `site/brand/`, `prototype/brand/`) and replaced the text logo in the header and footer, and made the header 88 px high.
> 1. Run `npm install` if needed, then `npm run build` and `npm run serve`. Open http://localhost:8099 and check the header logo (light on the hero, dark after scrolling), the footer lockup, the browser-tab icon, and the mobile layout at 390 px.
> 2. Run `python3 tools/check_a11y.py` and `python3 tools/check_behaviour.py` and report anything that fails.
> 3. Clear sessionStorage (or open a private window) and check the intro reveal on Home: it should play once (~1.15 s), then not again on Work or on return to Home, and not play with reduced motion on.
4. Tell me in five lines or fewer what changed since v2.0, whether anything still uses the old text logo, and what is still marked to-do on the pages.
> Don't change design or copy yet; just report.
