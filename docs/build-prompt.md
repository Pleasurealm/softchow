# SoftChow — Build brief

The full specification used to generate the app. Drop into any app-building
tool (Base44, Lovable, Replit, v0, Cursor).

---

Build a mobile-first social app called **SoftChow** — *"the curator's guide to
eating well."* It lets people discover, save, organize, and share restaurants
and dishes through curated lists, and follow trusted *taste makers* to see where
they eat. Core principle: **minimised user input — almost every interaction is a
tap, not typing.** Runs inside an iOS device frame; installable as a PWA.

## Visual identity (match precisely)

Editorial, print-inspired, gallery-quiet — **not** a typical dark foodie app.
Draw from the Alan Yau "108" design language. Tokens in
[`../design/tokens.css`](../design/tokens.css).

- **Colour:** cream paper `#f4f0e7` ground; near-black ink `#141210`; a single
  screen-print red `#d62410` for *now / hover / active*; hairlines `#d9d2c4`;
  a red overlay `rgba(214,36,16,.92)` washing image tiles on tap/hold.
- **Type:** `Archivo` (grotesque) for all UI — nav, labels, kickers, wordmark,
  buttons — UPPERCASE, wide tracking (`.22em` labels, `.42em` wordmark).
  `Spectral` (editorial serif) for headings + body; big headings weight 300,
  tight leading.
- **Form:** square, radius ≈ 0, no rounded cards; flat/print, shadows rare, use
  hairline separators; full-bleed image tiles that wash red and reveal the title
  in white uppercase on tap/hold.
- **Motion:** slow, deliberate — `cubic-bezier(.4,0,.1,1)` ~.42s fades and
  horizontal screen slides. Never bouncy. 8px spacing scale, generous whitespace.

## Screens & flow (click-through)

1. **Splash** — cream field, SoftChow logomark, tap to enter.
2. **Home** — two feeds: **Following** (activity from people you follow, e.g.
   *"Alan has added River Cafe to Chowlist"*, serif editorial rows with red
   kickers) and **Discover** (venues similar to your lists).
3. **Search** *(central interaction)* — one bar spanning **4 dimensions**:
   Cuisine · Taste Maker · Restaurant · Dish. Results browse as a layered
   drill-down: L1 type of lists → L2 type of restaurants → L3 by dish.
4. **Restaurant profile** — full-bleed hero, name, address, opening hours,
   dishes, who lists it, and the four quick actions.
5. **Blackbook** *(library)* — lists as full-bleed tiles with bold uppercase
   list name + *"by [curator]"* meta; a pinned **Liked** entry; a **"+ Create
   list"** row; tabs: Chowlist · Curators · Cuisines.
6. **Profile** — avatar, name, follower/following counts, created lists.

Bottom nav, 3 tabs: **Home · Search · Blackbook**.

## The 4 restaurant actions (every restaurant row/card)

- **Share** — OS share sheet (WhatsApp / Telegram / SMS).
- **Like** — bookmark-style; browsable like history, categorised thematically.
- **Save → Wishlist** — places not yet tried but want to.
- **Save → Chowlist** — places tried, with **rating + recommendation**.

When saving, pick an existing list or **create a new one** (e.g. "Italian, London").

## Dishes

On a restaurant profile, list its dishes. If a dish is missing, the user creates
a dish entry (**name + photograph**) and saves it straight to a list.

## Lists (Wishlist & Chowlist)

Live under the profile. **Privacy per list:** Private (closed) · Open (visible
to all) · Gated (approved few). Full management: add / edit / remove.
**Followers are notified of changes.**

## Follow system

Search & follow users (taste makers / taste suppliers). **Grant contacts
access** to follow existing users and invite non-users. **Resonance loop:** see
users who have one of *your* recommendations in *their* list → vet their
Chowlist → follow.

## Restaurant data

Seed with pre-populated **London** restaurants (name, address, opening hours),
extensible to other cities.

## Data model

See [`data-model.md`](data-model.md).

---

*Distilled from the SoftChow V1 user-flow brief (24.11.19).*
