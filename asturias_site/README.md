# Asturias website (Gijón, Lastres, food & cider)

Author: Hugo Gonzalez Cabanas
Course: CSCI220
Date: 2025-12-09

## Pages
- `index.html` (Home)
- `gijon.html`
- `lastres.html`
- `gastronomy.html` (Food & Cider)
- `visit.html` (form + testing notes)

## Assets
- `assets/css/styles.css` (single global stylesheet)
- `assets/js/main.js` (accessible menu + form validation)
- `assets/img/` (SVG logo + responsive image sets for every section)

## Publish on GitHub Pages
1. Create a repository (e.g., `asturias`).
2. Upload the contents of `asturias_site/` to the repo root.
3. Go to **Settings → Pages** → **Deploy from a branch** → Branch `main` and folder `/`.
4. Save and wait for deployment.
5. Share the resulting URL in Canvas.

## Validation
- HTML: W3C Nu HTML Checker.
- CSS: W3C CSS Validator.

## Testing (documented)
- Browsers: Chrome, Firefox, Safari.
- Viewports: ~360px (mobile), ~1366px (laptop), ≥1440px (wide desktop).
- Fixed issue: `aria-expanded` state of the menu button and visible focus for keyboard users.
