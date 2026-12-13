# [COMPANY NAME] — Landing Page

Static one-page site for a road freight / trucking business.
No build step. Deploy on GitHub Pages or Netlify.

## Local preview
Open `index.html` in a browser, or run:
    python3 -m http.server 8000

## What to replace
Search the repo for `[` and fill in every placeholder:

- `[COMPANY NAME]`, `[DOT]`, `[MC]`, `[PHONE]`, `[EMAIL]`, `[ADDRESS]`
- `[YEAR]`, `[N]` (fleet size), `[COVERAGE]` (insurance amount)
- `[REGION]`, `[EQUIPMENT]`, service list items
- `[X]` (quote response time), `[HOURS]`
- `[FORMSPREE_ID]` — create a free form at formspree.io and paste the ID

## Assets to add
- `images/logo.png` — client logo (transparent PNG)
- `images/truck-hero.jpg` — wide hero photo of an actual truck
- `images/truck-1.jpg` … `truck-3.jpg` — fleet photos

## Colors
Edit the `:root` variables in `css/style.css` to swap palettes:
- Navy & gold (default)
- Black & red: `--navy: #111; --gold: #c62828;`
- Blue & white: `--navy: #0b3d91; --gold: #ffffff;` (adjust text)

## Deploy
**GitHub Pages:** push to `main` → Settings → Pages → deploy from `main` / root.
**Netlify:** drag the folder into app.netlify.com/drop.
