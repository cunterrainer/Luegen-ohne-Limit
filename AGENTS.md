# Lügen ohne Limit

The interface copy is German by default and also available in English. Keep both languages complete: `src/i18n/messages.ts`, `src/content/help.de.ts`, and `src/content/help.en.ts`.

Question text in `src/data/catalog.de.txt` is approved wording: do not rewrite or invent cards. `src/data/catalog.en.txt` is its translation, line by line in the same order, because card ids are positional. Do not reorder one file without the other.

The app is one shared phone. Names are optional, stay in this browser, and only serve the random bidding order (`src/domain/players.ts`); without them the app must work the same. It has no accounts, scores, or network API. Do not add those.

Dev and preview servers stay on `127.0.0.1`. Do not bind `0.0.0.0`.

Every push to `main` deploys the app to GitHub Pages via `.github/workflows/pages.yml`. Do not remove that trigger.

Fonts, icons, and scripts ship with the app. Do not load them from a CDN at runtime.
