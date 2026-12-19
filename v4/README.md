# Old Money Club, v4

Plain HTML, CSS and JavaScript. No libraries, no build step. Open `index.html`.

## Files

| File | What it is |
|---|---|
| `index.html` | The page shell and the PostHog snippet (`site:'v4'`) |
| `v4.css` | The whole look. Tokens are at the top (Ashton Bespoke) |
| `v4.js` | Pages, bag, order form, my orders, saved, languages |
| `store.js` | The shop's data: products, looks, prices, facts, server. Same file as `final/` |
| `photos.js` | Photo map: `PHOTOS[id] = [big 720x960, small 400x533]` and the two logo SVGs |
| `img/` | Only the photos named in `photos.js`, plus the two logos |
| `fonts/` | Cormorant Garamond 500/600 and Inter Tight 400/500 (Latin + Cyrillic). Prata is for the owner page |
| `owner.html`, `theme.css` | The owner page, copied from `final/` unchanged |

## Rules this version follows

- The logo is the shop's own gold SVG (`img/`). On parchment the same file is drawn in ink with a CSS filter.
- Colours keep one job each: parchment `#e0ded8` page, ink `#262626` text and lines, wine `#38141b` the visit band only, white for sheets, gold `#E6D9B4` for the logo on dark only.
- One shape idea: arched look photos, pill buttons, round swatches. No shadows.
- One moment of motion: a look's dots arrive when it scrolls into view. "Reduce motion" is respected.
- No invented text. Every shop fact comes from `store.js`. `tagline` is not used.

## To change things

- **New photo:** save it under the same file name in `img/`. Nothing else changes.
- **Hero photos:** `HERO` at the top of `v4.js` (three look photos on desktop, the first one on phones).
- **Words:** the `T` table at the top of `v4.js` (Uzbek and Russian).
- **Real sizes:** set `demoSizes:false` in `store.js` and the "sizes are an example" line goes away.
- **The "demo" label:** `#demotag` in `index.html`.

## App parts (phone)

The shop can be put on a phone's home screen and then opens like an app, with no browser bars.

- `manifest.webmanifest`: the name, the app mode and the icons.
- `icons/`: gold letters of the logo on the wine ground (192, 512, a maskable 512, and 180 for iPhone). They were made from `img/df51b73b11.svg` by stacking its own letters in three lines; a square mark from the shop can replace them under the same file names.
- Opening screen: `#launch` in `index.html`. It shows the two-line logo only when the shop is opened from the home screen icon, for 0.7 to 3 seconds.
- `sw.js`: keeps the shop open on weak internet.
  - Page, script, styles and data: the newest copy from the network; the kept copy if the network is down or slower than 3 seconds.
  - Photos and logo: the kept copy at once, refreshed behind it. A photo saved again under the same file name reaches a phone from its second view.
  - Fonts: kept copy only.
  - A few seconds after opening, the small catalogue photos (88 files, about 1.3 MB) are kept in the background. Not on a phone set to save data.
  - It never handles `owner.*`, anything the owner page asks for, orders, or any database call. An order always needs the network.
- Share: the "Ulashish" button on a piece and on a look opens the phone's share sheet with a link to that piece (in the chosen colour) or look. Where there is no share sheet the link is copied and a short note says so.

When `v4.js` or `v4.css` change, raise their `?v=` number in `index.html` as before. `sw.js` needs no change for that.

## Server (the demo database, `om_` prefix)

- Order: `POST /rest/v1/om_orders` with `id, ref, lang, name, phone, method, address, comment, pin, items, total`. The same `id` is kept on a retry; 409 means it already arrived.
- Sizes without a size are sent as `Standart`. "I don't know my size" is sent as `do‘kon aniqlaydi` / `уточнит магазин`.
- Status: `rpc/om_order_status`. Stock: `rpc/om_stock_all` (qty 0 = sold out). Back in stock: `om_notify`.
