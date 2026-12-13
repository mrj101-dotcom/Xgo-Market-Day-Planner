# Xgo Market Day Planner — Demo — v1.2

## Changelog
- v1.2 (13 Dec 2026): Peak Performance upgrade — faster loading and smoother feel, no features changed. Single cached time formatter for the demo log (was a new Intl object per entry); ticking an item bought, removing an item, adding an item, clearing bought items and setting the budget now re-render only the budget + list (was a full rebuild of markets, filters, budget, list and today on every tick); filter clicks flip the active class in place and re-render only the list; "Plan this market" re-renders only markets, filters and list; market `<select>` options built once (were rebuilt from a string on every render); budget totals computed once per CSV export (was three passes); lists built in a DocumentFragment and attached once; budget field only rewritten when its value actually changed; hot DOM nodes cached once. Single file, no external dependencies, 44px touch targets, glassy cards and demo log ("Demo log · simulated entries only") unchanged. Demo warnings and honest limits unchanged; no price change; nothing published to GitHub or Gumroad.
- v1.1 (13 Dec 2026): 2027-spec polish — glassy rounded cards (18px, soft shadows, backdrop blur), tighter header with SVG market-stall icon, tabular AUD numbers, neat SVG check replacing ✓ on the planned-market button, 44px touch targets, focus-visible outlines, responsive phone/desktop layout, light/dark (`prefers-color-scheme`, `color-scheme: light dark`), and a capped (30) on-screen demo log ("Demo log · simulated entries only", with Clear button) logging adds, bought ticks, budget sets, market plans, clears, resets and CSV downloads. Added explicit local-only privacy note. Demo warnings and honest limits unchanged; no price change; nothing published to GitHub or Gumroad.

An original Xgo demo planner for Sunshine Coast market days, inspired by local shopping and fleet-planning tools — with no copied branding, logos, text or assets.

## What it does
- **What's on today?** — works out from your device's date which of the four markets is open today, and the next market day when none is open
- **Market cards** — the only four markets in this demo, with a "Plan this market" button that sets it as your planned market and filters the list
- **Shopping checklist** — add what to buy, choose the market and a category (Produce / Bakery / Pantry / Plants / Crafts / Other), and an estimated price in AUD; tick items as bought, remove items, filter by market
- **Budget tracker (AUD)** — set your own market-day budget (demo example: A$80); shows budget, planned total, spent (ticked as bought), left after bought items, and left if you buy everything planned, with a progress bar and an over-budget warning
- **List tools** — clear bought items, download the list as CSV, print the list, reset to the demo list
- **Local only** — list and budget are saved only in this browser (local storage); nothing is sent anywhere

## Markets included — 4 only, no others invented
| Market | Day(s) | Hours |
|---|---|---|
| Eumundi Markets | Wednesday & Saturday | Not listed in this demo — no hours invented |
| Noosa Farmers Market | Sundays | Not listed in this demo — no hours invented |
| Kawana Farmers Market | Saturdays | 7am–12pm |
| Yandina Country Market | Saturdays | 6am–12pm |

No addresses, stall lists, or live opening information are included.

## Sample data (demo examples, invented — not real stall prices)
- Fresh vegetables — Noosa Farmers Market — Produce — A$12.00
- Sourdough loaf — Eumundi Markets — Bakery — A$9.00
- Free-range eggs (dozen) — Kawana Farmers Market — Produce — A$8.50
- Potted herb plant — Yandina Country Market — Plants — A$7.00
- Local honey — Eumundi Markets — Pantry — A$14.00

Planned total for the demo list: A$50.50 against the demo A$80 budget (A$29.50 left if everything is bought).

## Honest limits
Demo only. Local demo data only, no live data, no real-time market information, no addresses or stall prices, and no purchase or booking is made here. Hours are shown only where they were supplied for this demo.

## Files
- `index.html` — single-file app, v1.2
- `README.md` — this file

## Testing
- `node --check` on the extracted script block: **PASS**
- jsdom functional tests: **25/25 pass, 0 JS errors** (pre-v1.1). Re-tested after v1.1 (13 Dec 2026): 25/25 jsdom checks pass, 0 JS errors; `node --check` PASS on the extracted inline script. Re-tested after v1.2 Peak Performance (13 Dec 2026): **22/22 jsdom checks pass, 0 JS errors** (test script in `/tmp/peak-test-market.js`, jsdom from `~/workspace/test-v130/node_modules`) — page loads, exactly the 4 markets with the stated days/hours (no invented hours for Eumundi or Noosa), Saturday/Sunday/Monday "what's on today" logic (Sat 19 Dec 2026: Eumundi, Kawana, Yandina; Sun 20 Dec: Noosa only; Mon 21 Dec: none, next Wednesday Eumundi), demo totals (A$50.50 planned / A$29.50 left on A$80), add valid item, reject empty name / unknown market / negative price, tick-bought updates spent (A$12.00) and left (A$68.00), budget cut to A$40 gives A$-10.50 left-if-planned with over-budget message (corrected from the A$-16.50 previously written here — 40 − 50.50 = −10.50), Kawana filter shows 1 item, remove item, CSV export contents, reset restores the 5 demo items, no external script sources, AUD labelling.

Suggested price if listed on Gumroad: US$19. Suggested GitHub repo (private, after approval): `Xgo-Market-Day-Planner`.

Do not upload anything to GitHub or Gumroad until Joel says so.
