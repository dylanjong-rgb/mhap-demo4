# MHAP · Demo 4 homepage

**Live page:** https://dylanjong-rgb.github.io/mhap-demo4/ · [繁體](https://dylanjong-rgb.github.io/mhap-demo4/?lang=hant) · [简体](https://dylanjong-rgb.github.io/mhap-demo4/?lang=hans)

A single-page homepage concept for the MHAP tender pitch (T-20260481), built on the Healthy Futures (Demo 1) components. Plain HTML, CSS and JS, no build step.

- `index.html`: the page
- `assets/js/v2/landing.js` and `assets/css/v2-landing.css`: this homepage's layout, motion and interactions
- `assets/js/v2/core.js`, `assets/js/shared/`, `assets/css/v2.css`, `assets/css/templates.css`: shared header, footer, cards and strings
- `design-system.html`: a basic design system page, opened from the "Design system" link in the footer (keeps the language)

This is a homepage-only demo: links to inner pages show their hover state but do not open. Menus drop down on hover; the header hides while scrolling down and returns on a small scroll up; a "Back to top" button appears after the first screen.

Run locally: `python -m http.server 8000`, then open http://localhost:8000/.

Figures, quotes and names are sample content for design demonstration and are not verified. Photo and video credits: `CREDITS.md` and `assets/img/CREDITS.md`.
