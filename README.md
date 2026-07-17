# SoftChow

**The curator's guide to eating well.**

SoftChow is a mobile-first social app to discover, save, organize, and share
restaurants and dishes through curated lists — and to follow trusted *taste
makers* to see where they eat.

Core principle: **minimised user input — almost every interaction is a tap,
not typing.**

---

## What it does

- **Discover & Follow** — a Following feed of activity from people you follow
  (e.g. *"Alan has added River Cafe to Chowlist"*) and a Discover feed of
  venues similar to those in your lists.
- **Search across 4 dimensions** — Cuisine · Taste Maker · Restaurant · Dish,
  browsable as a layered drill-down (type of lists → type of restaurants → by dish).
- **4 actions on every restaurant** — Share (WhatsApp/Telegram/SMS), Like
  (bookmark), Save to **Wishlist** (want to try), Save to **Chowlist** (tried,
  rated & recommended).
- **Lists with privacy** — Private (closed), Open (visible to all), or Gated
  (approved few). Followers are notified of changes.
- **Dishes** — add a dish entry (name + photograph) straight to a list.
- **Blackbook** — your library of lists, curated like a record collection.

## Design language

Editorial, print-inspired, gallery-quiet — drawn from the Alan Yau "108"
system. Warm cream paper, near-black ink, a single screen-print red, square/flat
forms, and serif + grotesque type. See [`design/tokens.css`](design/tokens.css).

## Repository

| Path | Contents |
|---|---|
| [`docs/build-prompt.md`](docs/build-prompt.md) | The full app specification / build brief |
| [`docs/data-model.md`](docs/data-model.md) | Entities and relationships |
| [`design/tokens.css`](design/tokens.css) | Colour, type, spacing, and motion tokens |

## Run the prototype

The app is a self-contained React prototype (React + Babel are **vendored** in
`vendor/`, so it needs no CDN and no build step). Because the screens load as
`text/babel` modules, it must be served over HTTP — opening `index.html` from
`file://` won't work.

```bash
# from the repo root
python3 -m http.server 8000
# then open http://localhost:8000
```

Or deploy it as a static site (GitHub Pages, Netlify, Vercel) — no build
required.

### What's in the app

| Path | Role |
|---|---|
| `index.html` | Entry — foundations/tokens, the red loading page, script loads |
| `fonts/AlanYau.ttf` | The real Alan Yau counting-rod typeface (identity numerals) |
| `app/data.js` | London seed content — restaurants, curators, lists, dishes |
| `app/ios-frame.jsx` | iOS device frame (bezel, status bar, home indicator) |
| `app/screens.jsx` | Splash, Home, Search, Blackbook, Restaurant, List, Profile |
| `app/app.jsx` | App shell + router |
| `vendor/` | Vendored React, ReactDOM, Babel-standalone |

The loading page and identity numerals (ratings, counts, stats) are set in the
genuine Alan Yau counting-rod font; the rest follows the cream/ink/screen-print
-red editorial system.

## Status

Working interactive prototype (Splash → Home → Search → Blackbook → Restaurant,
with Like / Wishlist / Chowlist save flows).

## Origin

Distilled from the original **SoftChow V1 user-flow brief (24.11.19)** and the
Alan Yau "108" editorial design system.
