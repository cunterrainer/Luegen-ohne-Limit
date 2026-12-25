# Lügen ohne Limit

The interface copy is German. Question text in `src/data/catalog.de.txt` is approved wording: do not rewrite, translate, or invent cards.

The app is one shared phone. It has no players, accounts, scores, or network API. Do not add those.

Dev and preview servers stay on `127.0.0.1`. Do not bind `0.0.0.0`.

Every push to `main` deploys the app to GitHub Pages via `.github/workflows/pages.yml`. Do not remove that trigger.

Fonts, icons, and scripts ship with the app. Do not load them from a CDN at runtime.
