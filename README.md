# Retromade apps site

The page for Retromade's Mac apps and open-source contributions. Plain HTML, CSS and a little JavaScript; no build step.

- `index.html`: all the content. Each app is an `<article>` with the same id its icon links to from the hero bar.
- `styles.css`: colors and type are at the top, in `:root`.
- `main.js`: the hero bar's hover behaviour, the clock, and the support link.
- `assets/`: app icons (from each app's `.icns`) and screenshots (from each repo's `docs/screenshot.png`).

## Turning on support

When the tip jar exists (Buy Me a Coffee, Ko-fi or GitHub Sponsors), put its link in `SUPPORT_URL` at the top of `main.js`. The "not open yet" note then becomes a "Buy me a coffee" button.

## Preview

Open `index.html` in a browser.
