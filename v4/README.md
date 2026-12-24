# Old Money Club, v4

**The app opens at the short address** https://toxirovteacher.github.io/oldmoney/ (`/index.html` in the root). It is the same page as `app/index.html`, only the paths differ (`window.OMC_R`): change both together. The laptop shop is `v4/index.html`, the owner page `v4/owner.html`.

## The sale (24 Dec 2026)

- `sale` in `store.js`: `by` gives one price to each category (outerwear and shoes 800 000, cardigans, knitwear and T-shirts 400 000), `pid` gives one piece its own (`m2-07` 800 000). `price`, `pc` and `ask` stay the ORIGINAL prices. A piece that costs less than the sale price keeps its own price.
- While the sale is on, the shop shows the sale price and the original price crossed out. A piece with `ask` (original price not known) shows only the sale price, and "Narxi so'raladi" when the sale is over.
- **To end it:** owner page, tab "Narxlar", "Chegirmani tugatish" (two taps). It writes `sale` in the table `om_cfg` through `om_owner_set_sale`; every phone reads it with `om_site()` when it opens and every 30 seconds. No new publishing is needed.

Plain HTML, CSS and JavaScript. No libraries, no build step. Open `index.html`.

## Files

| File | What it is |
|---|---|
| `index.html` | The page shell and the PostHog snippet (`site:'v4'`) |
| `v4.css` | The whole look. Tokens are at the top (Ashton Bespoke) |
| `v4.js` | Pages, bag, order form, my orders, saved, languages |
| `store.js` | The shop's data: the Day 1 and Day 2 products (Dec 2026), prices, facts, server. `m1-01` is model 1-01 of the Google Sheet |
| `photos.js` | Photo map: `PHOTOS[id] = [webp 720x960, webp 400x533, width of the sharp page copy, width of the zoom copy, 1 = a picture that fills the frame]`, and `FIT[id] = [x, y, width, height, 1]`: where the piece stands in its picture, in thousandths; the last 1 = there is a full picture `-z` |
| `img/` | The photos named in `photos.js` and the hidden photos named in `hidden-closeups.json`. Every photo has `<sheet code>-<n>.webp` and `-s.webp` for old phones, and sharp AVIF copies for all others: `-s` 400, `-m` 800, `-l` 1440 (product page), `-x` 1752 (product page on very fine screens), `-z` the full picture for the zoom: twice as big (3504 for the whole frame), cut to the piece (`FIT` and 12 thousandths around it, `omcCut` in `zoom.js`). `<code>-in` is the open coat with its lining. `<code>-b` is the real brand label of a Day 1 piece (hidden since 24 Dec). `cut-<code>` are the pieces without a background for the first screen (`-l` for big phones, `-s` a 5 KB copy that shows at once), `share.jpg` the picture of the link, `qr.svg` the code on a laptop, `logo-gold.svg` and `logo-ink.svg` the shop's real logo. The files, plus the two logos. Day 1: front, back, detail, worn. Day 2 coats: front, worn, label, worn open, worn from behind, back, close-ups. Side 2 of a two-sided coat: `<code>-s2-<n>` |
| `fonts/` | Cormorant Garamond 500/600 and Inter Tight 400/500 (Latin + Cyrillic) |
| `zoom.js`, `zoom.css` | The full-screen photo viewer of the shop and the app: swipe, two fingers, double tap, wheel, arrow keys. The light picture is there at once, the full one comes by itself and is asked for again (1, 2, 4, 8 seconds, and when the phone is online again). The zoom ends at the real size of the full picture, so nothing is ever stretched. `zoom.js` also asks again for every other picture of the page that did not arrive |
| `owner.html`, `owner.css`, `owner.js` | The owner page, rebuilt for v4 with two looks |

## A product in `store.js`

- **No raw photos in the products.** The close-ups went out on 23 Dec 2026, the photos of the brand labels on 24 Dec (A'zamjon: they make the shop look cheap). The files are still in `img/`; `hidden-closeups.json` keeps the product, colour and place of each one. Never put one back without his word.
- **The whole piece is always seen.** The product page and the zoom place every picture with `FIT`: as big as the place over the sheet allows, never cut. A picture on the man ends at both edges, so it stands on the sheet (`.man`); a new picture needs its line in `FIT`.
- Brands: one row of names that scrolls to the side, in Tenor Sans. His label photos were tried as logo tiles on 24 Dec and taken out again ("don't use images i take"). A logo goes in only as an official file from the brand or the supplier.
- Suggestions ("Shu bilan kiying", "O'xshash kiyimlar", "Siz uchun", the bag) are worked out in `app/app.js` from category, colour, brand and price: `GOES`, `TONE`, `PAIR`, `CLASSIC`, `FINE`. A new piece needs no work, only a colour that is in `TONE`.
- Laptop shop: an odd last picture takes the whole row (`wd` in `v4.js` and `v4.css`), so no empty hole stays.
- Small pictures: in the app every product has a row of them under the big photo (`thumbs` in `app/app.js`), so the inside and the back are seen without swiping. On a low screen (a phone browser with its bars) the photo and the row give up some height (`--lo` in `app/app.css`), so that the name and the price stay on the first screen.
- Shoes: category `shoes`, own size table in `sizeGroups`. Four pictures in the same order for every colour: 1 side, 2 pair, 3 from above, 9 insole (the owner's choice, 24 Dec 2026). Pictures 4 to 8 are still in `img/` and `photos.js`, they are only not named in `store.js`; in the app the view stays when the colour changes (`pv` in `app/app.js`); clothes start at the front again.
- `brand`: the name on the label of the piece. It shows on the card, on the product page, in the "Brendlar" list on the home page, on its own page (`#/brand/<name>`) and in the owner page. Leave it out when the brand is not known or not confirmed.
- `price` is for all colours. `pc:{colour:price}` gives one colour its own price. `ask:[colour]` shows "Narxi so'raladi".
- `rev:{colour:[photos]}`: a coat that can be worn on both sides. The page gets a "1-tomoni / 2-tomoni" switch.
- `sizeGroups`: number sizes (46 to 58) share one table on the owner page.

## Rules this version follows

- The logo is the shop's own gold SVG (`img/`). On parchment the same file is drawn in ink with a CSS filter.
- Colours keep one job each: parchment `#e0ded8` page, ink `#262626` text and lines, wine `#38141b` the visit band only, white for sheets, gold `#E6D9B4` for the logo on dark only.
- One shape idea: arched look photos, pill buttons, round swatches. No shadows.
- One moment of motion: a look's dots arrive when it scrolls into view. "Reduce motion" is respected.
- No invented text. Every shop fact comes from `store.js`. `tagline` is not used.

## To change things

- **Looks:** `looks` in `store.js` is empty, so every "Obrazlar" link hides itself. Add a look and they come back.
- **Price not known:** leave `price` out (whole piece) or name the colour in `ask`; the shop shows "Narxi so'raladi".
- **Original price not known:** 1-04, 1-10a, 3-01b, 3-02a, 3-04b (`ask` or no `price`).

- **New photo:** save it under the same file names in `img/` (two WebP and four AVIF sizes). Nothing else changes.
- **Hero photos:** `HERO` at the top of `v4.js` (three photos on desktop, the first one on phones); it reads `home.hero` in `store.js`. The first screen of the app is `home.slides`: `[product, colour, cut-out]`; the cut-outs are `img/cut-<code>`.
- **Words:** the `T` table at the top of `v4.js` (Uzbek and Russian).
- **Real sizes:** set `demoSizes:false` in `store.js` and the line "the shop confirms your size on the phone" goes away.
- **The "demo" label:** `#demotag` in `index.html`.

## App parts (phone)

The shop can be put on a phone's home screen and then opens like an app, with no browser bars.

- `manifest.webmanifest`: the name, the app mode and the icons.
- `icons/`: the shop's real logo in gold on navy (192, 512, a maskable 512, and 180 for iPhone).
- Opening screen: `#launch` in `index.html`. It shows the two-line logo only when the shop is opened from the home screen icon, for 0.7 to 3 seconds.
- `sw.js`: keeps the shop open on weak internet.
  - Page, script, styles and data: the newest copy from the network; the kept copy if the network is down or slower than 3 seconds.
  - Photos and logo: the kept copy at once, refreshed behind it. With no network the small copy of a photo is shown. The full pictures (`-x`, `-z`) are never kept. A photo saved again under the same file name reaches a phone from its second view.
  - Fonts: kept copy only.
  - A few seconds after opening, the small catalogue photos (the front picture of every colour) are kept in the background. Not on a phone set to save data.
  - It never handles `owner.*`, anything the owner page asks for, orders, or any database call. An order always needs the network.
- Share: the "Ulashish" button on a piece and on a look opens the phone's share sheet with a link to that piece (in the chosen colour) or look. Where there is no share sheet the link is copied and a short note says so.

When `v4.js` or `v4.css` change, raise their `?v=` number in `index.html` as before. `sw.js` needs no change for that.

## Server (the demo database, `om_` prefix)

- Order: `POST /rest/v1/om_orders` with `id, ref, lang, name, phone, method, address, comment, pin, items, total`. The same `id` is kept on a retry; 409 means it already arrived.
- Sizes without a size are sent as `Standart`. "I don't know my size" is sent as `do‘kon aniqlaydi` / `уточнит магазин`.
- Status: `rpc/om_order_status`. Stock: `rpc/om_stock_all` (qty 0 = sold out). Back in stock: `om_notify`.

## Owner page

Open `owner.html` and enter the owner code. The code is kept only in that browser tab, never in a file.

It is a work tool, so it does not look like the shop: a light ground, white cards, a wine menu with the gold logo, one sans typeface (Inter Tight), an icon on every tab and a colour for every order status.

Two looks, one page. The switch "Ko'rinish: Panel | Doska" is in the header on a big screen. `owner.html?look=panel` and `owner.html?look=board` open one directly. The choice is remembered in the browser.

- **A, Panel:** wine side menu, four number tiles (new, in progress, today's sales, sold-out sizes), then the queue, the open order and the customer side by side (three columns from 1500px, two on a laptop). The page does not scroll, each pane does.
- **C, Doska (board):** wine top bar, one column for each step (Yangi, Tasdiqlandi, Qadoqlandi, Yetkazishga berildi, Yetkazildi), a button on every card that does its next step, the open order in a panel on the right. "Bekor qilingan" shows the cancelled column.
- **Phone (below 1000px), both looks:** the list, then one order with "call" and the next step fixed at the bottom.
- Text grows with the screen (16px, 17px from 1500px, 19px from 2200px).

Tabs:

- **Buyurtmalar:** search by number, name or phone. The order: steps, next-step button, cancel (two taps), print, every piece with photo, colour, size and stock left. The customer: what to settle on the call, name, phone, Telegram, copy, their other orders, address, comment, the Telegram text.
- **Qoldiq:** on a big screen one table (rows are pieces and colours, columns are sizes): type a number or press plus and minus. On a phone a simple list. "Sold out" and "low" filters, search.
- **Kutayotganlar:** "tell me when it's back" requests.
- **Narxlar:** the sale switch and the original, sale and current price of every piece.
- **Bugun:** today's numbers, orders by status, the last 7 days, top pieces, demo reset.

Keys (read by key position, so they work in the Russian layout too):

| Key | What it does |
|---|---|
| Up / Down | previous / next order (on the board also Left / Right between columns) |
| Enter | the next step of the open order |
| Z | put the last step back (also the "Qaytarish" button in the toast, 7 seconds) |
| / | search |
| P | print the open order. Next to every piece stands its BILLZ barcode (Code 128) |
| N | open the new order |
| 1 to 5 | the five tabs |
| In the stock table | arrows move between cells, Enter saves and goes down, + and - change by one, Esc cancels |

A new order: a wine band across the top with the order number, a three-note sound that repeats every 12 seconds (at most ten times), and a flashing tab title. They stop when the order is opened or confirmed. The order being read is never replaced by the new one. The sound button in the header turns the sound off and remembers it. A browser plays sound only after the first click or key on the page.

Other rules:

- It refreshes every 3 seconds. A save waits at most 15 seconds for an answer.
- All customer text is escaped before it is shown.
- Checked with 186 automated checks (both looks at 1920 and 2560, laptop, phone, keys, the new-order band, the stock table, print) against a local copy of the database rules, not the real database.
- **BILLZ barcodes:** the table `om_billz` (piece, colour, size, barcode, article, sure), read with the owner's code through `om_owner_codes`. Nobody else can read it, and the numbers are not in this repository. An empty size = the model has one code for all sizes. `sure = false` prints "Yorliq bilan solishtiring". A new piece needs its rows in this table.
- **Barcode scanner:** it types like a keyboard. When the owner page is in front instead of BILLZ, `scan()` keeps the keys back, so no tab changes and no order moves on by mistake, and the page says which piece was scanned.
- When the owner picks one look, the other can be removed: the panel is `ordersBody()` and `body.la` in the CSS, the board is `boardBody()`, `moveBoard()` and `body.lc`.
