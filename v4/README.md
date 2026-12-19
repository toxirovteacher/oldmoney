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
| `fonts/` | Cormorant Garamond 500/600 and Inter Tight 400/500 (Latin + Cyrillic) |
| `owner.html`, `owner.css`, `owner.js` | The owner page, rebuilt for v4 (the old one is still in `final/`) |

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

## Server (the demo database, `om_` prefix)

- Order: `POST /rest/v1/om_orders` with `id, ref, lang, name, phone, method, address, comment, pin, items, total`. The same `id` is kept on a retry; 409 means it already arrived.
- Sizes without a size are sent as `Standart`. "I don't know my size" is sent as `do‘kon aniqlaydi` / `уточнит магазин`.
- Status: `rpc/om_order_status`. Stock: `rpc/om_stock_all` (qty 0 = sold out). Back in stock: `om_notify`.

## Owner page

Open `owner.html` and enter the owner code. The code is kept only in that browser tab, never in a file.

- **Buyurtmalar:** list with filters (all, new, in progress, done, cancelled) and search by number, name or phone. One order in detail: steps, next-step button, cancel (two taps), what to settle on the call, customer with call / Telegram / copy, their other orders, address, every piece with photo, colour, size, stock left, the Telegram text and print.
- **Qoldiq:** stock per colour and size with plus and minus, "sold out" and "low" filters, search.
- **Kutayotganlar:** "tell me when it's back" requests.
- **Bugun:** today's numbers, orders by status, the last 7 days, top pieces, demo reset.
- It refreshes every 3 seconds and rings when a new order arrives.
- All customer text is escaped before it is shown.
