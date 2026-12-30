# Xgo Market Day Planner — Demo — v1000.0

## Changelog

### Milestone: v2.0 — Search & sort (13 Dec 2026)
- Search box filters the list live by item name, market or category (press `/` to jump to it).
- Sort control: order added, name A–Z, price low→high, price high→low, category.
- Empty state now distinguishes "list is empty" from "no items match your search or filter".

### Milestone: v10.0 — Quantities (13 Dec 2026)
- Every item now has a quantity (1–99, default 1); line total is price × quantity and all budget totals use line totals.
- List shows "× N" and the per-unit price when quantity is over 1.
- Quantities are clamped to 1–99 on add, edit and import; CSV gains Qty and Line total columns.

### Milestone: v20.0 — Edit items in place (13 Dec 2026)
- Each item has an Edit button that opens an inline form (name, market, category, price, quantity) with Save/Cancel — no more delete-and-re-add to fix a typo.
- Edit validation matches the add form (name required, price A$0+, quantity 1–99).

### Milestone: v30.0 — Where the money goes (13 Dec 2026)
- New "Where the money goes" card: planned spend broken down by market (all four) and by category (only categories in use).
- Breakdown updates live on every add, edit, tick, remove, undo and import.

### Milestone: v40.0 — 7-day market calendar (13 Dec 2026)
- New "Next 7 days" calendar strip from the device date, showing which of the four demo markets is open each day, with today highlighted.
- Calendar uses the same demo days as "What's on today?" — no new markets or hours invented.

### Milestone: v50.0 — Undo & duplicate (13 Dec 2026)
- Undo button (and Ctrl/⌘+Z) restores the last change: add, edit, tick, remove, duplicate, clear bought, budget set/preset, reset and import. Undo history is capped at 20 steps and the button is disabled when there is nothing to undo.
- Duplicate button copies an item as "Name (copy)", unticked, ready to adjust.

### Milestone: v60.0 — Budget presets (13 Dec 2026)
- One-tap budget presets: A$40, A$60, A$80, A$120. Presets are undoable and logged like a manual budget set.

### Milestone: v70.0 — JSON export & import (13 Dec 2026)
- Download the list as JSON (app, version, budget, items) alongside the existing CSV.
- Import a JSON list exported from this demo: invalid JSON, non-list files and unusable items are rejected with a plain message; valid items are kept and bad ones dropped, never trusted blindly. Import is undoable.

### Milestone: v80.0 — Accessibility (13 Dec 2026)
- Polite `aria-live` region announces adds, ticks, edits, duplicates, removals, budget changes, imports and undos.
- Keyboard shortcuts: `/` focuses search, Ctrl/⌘+Z undoes (both ignored while typing in a field).
- Print view now hides the search, sort, presets and action buttons (`.no-print`) so the printed list is clean.

### Milestone: v90.0 — Storage migration & validation (13 Dec 2026)
- Storage key moved to `xgo-market-day-planner-v100`; a saved list from the old v1 key is migrated automatically instead of being lost.
- Saved and imported items are validated and normalised on load (unknown market or bad price dropped, quantity clamped 1–99, category defaulted to Other, name trimmed to 80 characters). A corrupt save falls back to the demo list.

### Milestone: v100.0 — Final polish (13 Dec 2026)
- Version bumped to v100.0 everywhere user-facing (title, footer note, JSON export, storage key).
- Phone layout (375px) verified by CSS: calendar drops to 2 columns, breakdown stacks to one column, add/edit forms collapse to 2 columns, all controls stay full-width where needed; 44px touch targets and dark mode unchanged.
- Demo warnings and honest limits unchanged; no price change; nothing published to GitHub, Google Drive or Gumroad.

### Earlier versions
- v1.2 (13 Dec 2026): Peak Performance upgrade — faster loading and smoother feel, no features changed. Single cached time formatter for the demo log (was a new Intl object per entry); ticking an item bought, removing an item, adding an item, clearing bought items and setting the budget now re-render only the budget + list (was a full rebuild of markets, filters, budget, list and today on every tick); filter clicks flip the active class in place and re-render only the list; "Plan this market" re-renders only markets, filters and list; market `<select>` options built once (were rebuilt from a string on every render); budget totals computed once per CSV export (was three passes); lists built in a DocumentFragment and attached once; budget field only rewritten when its value actually changed; hot DOM nodes cached once. Single file, no external dependencies, 44px touch targets, glassy cards and demo log ("Demo log · simulated entries only") unchanged. Demo warnings and honest limits unchanged; no price change; nothing published to GitHub or a payment checkout.
- v1.1 (13 Dec 2026): 2027-spec polish — glassy rounded cards (18px, soft shadows, backdrop blur), tighter header with SVG market-stall icon, tabular AUD numbers, neat SVG check replacing ✓ on the planned-market button, 44px touch targets, focus-visible outlines, responsive phone/desktop layout, light/dark (`prefers-color-scheme`, `color-scheme: light dark`), and a capped (30) on-screen demo log ("Demo log · simulated entries only", with Clear button) logging adds, bought ticks, budget sets, market plans, clears, resets and CSV downloads. Added explicit local-only privacy note. Demo warnings and honest limits unchanged; no price change; nothing published to GitHub or a payment checkout.

An original Xgo demo planner for Sunshine Coast market days, inspired by local shopping and fleet-planning tools — with no copied branding, logos, text or assets.

## What it does
- **What's on today?** — works out from your device's date which of the four markets is open today, and the next market day when none is open
- **Next 7 days** — calendar strip showing which demo markets are open each of the next 7 days
- **Market cards** — the only four markets in this demo, with a "Plan this market" button that sets it as your planned market and filters the list
- **Shopping checklist** — add what to buy, choose the market and a category (Produce / Bakery / Pantry / Plants / Crafts / Other), an estimated price in AUD and a quantity (1–99); tick items as bought, edit items in place, duplicate items, remove items, filter by market, search by name/market/category, sort by name/price/category
- **Budget tracker (AUD)** — set your own market-day budget (demo example: A$80) or tap a preset (A$40/60/80/120); shows budget, planned total, spent (ticked as bought), left after bought items, and left if you buy everything planned, with a progress bar and an over-budget warning
- **Where the money goes** — planned spend broken down by market and by category
- **Undo** — undo the last change (button or Ctrl/⌘+Z), up to 20 steps
- **List tools** — clear bought items, download the list as CSV or JSON, import a JSON list, print the list, reset to the demo list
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
- Fresh vegetables — Noosa Farmers Market — Produce — A$12.00 × 1
- Sourdough loaf — Eumundi Markets — Bakery — A$9.00 × 1
- Free-range eggs (dozen) — Kawana Farmers Market — Produce — A$8.50 × 1
- Potted herb plant — Yandina Country Market — Plants — A$7.00 × 1
- Local honey — Eumundi Markets — Pantry — A$14.00 × 1

Planned total for the demo list: A$50.50 against the demo A$80 budget (A$29.50 left if everything is bought).

## Honest limits
Demo only. Local demo data only, no live data, no real-time market information, no addresses or stall prices, and no purchase or booking is made here. Hours are shown only where they were supplied for this demo.

## Files
- `index.html` — single-file app, v100.0
- `README.md` — this file

Also included in this package: `.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CODEOWNERS` · `CODE_OF_CONDUCT.md` · `CONTRIBUTING.md` · `LICENSE` · `PRIVACY.md` · `SECURITY.md` · `SUPPORT.md` · `test.js` — support, privacy, security, licence and GitHub permission files where shown. Ask first / pull request only / only moelzy merges; never send passwords, card details or codes.

## Testing
- `node --check` on the extracted script block: **PASS**
- jsdom functional tests: **58/58 pass, 0 JS errors** (test script in `/tmp/test-market-v100.js`, jsdom from `~/workspace/test-v130/node_modules`) — page loads, exactly the 4 markets with the stated days/hours (no invented hours for Eumundi or Noosa), Saturday/Sunday/Monday "what's on today" logic (Sat 19 Dec 2026: Eumundi, Kawana, Yandina; Sun 20 Dec: Noosa only; Mon 21 Dec: none, next Wednesday Eumundi), 7-day calendar (7 cells, Sat 3 markets, Sun Noosa only, Mon none), demo totals (A$50.50 planned / A$29.50 left on A$80), add valid item, reject empty name / unknown market / negative price, quantity (3 × A$2.00 = A$6.00, qty clamped to 1, "× 3" shown), tick-bought updates spent (A$12.00) and left (A$68.00), search (honey → 1 item, no-match message), sort (price high→low, name A–Z), breakdown (Eumundi A$23.00, Produce A$32.50), inline edit (opens form, saves new name), duplicate + undo (copy added, undo removes it, undo button state), budget preset A$40 with over-budget message, JSON export (version 100.0) and import (valid list replaces, invalid JSON / non-list / bad items rejected), CSV Qty + Line total columns, aria-live announcements, v1 storage migration (budget A$55, valid item kept, bad item dropped), reset restores the 5 demo items, demo log entries, no external script sources, v100.0 in title/footer, 375px media query and print hiding present.
- Phone (375px) layout checked by CSS inspection only — no live browser viewport render was available in this run; calendar → 2 columns, breakdown → 1 column, add/edit forms → 2 columns at ≤640px/≤800px.

Subscription: A$20/month via the official Stripe checkout in this package. Status (30 Dec 2026): part of the Xgo catalogue on GitHub (ask-first, permission-only; only moelzy merges). Subscription-only via Xgo Premium A$20/month at the official Stripe checkout in this package — no one-off sale. Local upgrades batch for moelzy's approval before pushing.

Do not upload anything to GitHub or a payment checkout until Joel says so.

---
© 2026 Joel Garland / Xgo — All rights reserved. Do not copy, redistribute or use commercially without permission.

## Contribute

Want to help add to this project? See [CONTRIBUTING.md](CONTRIBUTING.md). Contributions are welcome via pull request and are licensed to Joel Garland / Xgo — see CONTRIBUTING.md for details.


## New specifications (28 Dec 2026) — v1000.0

Local upgrade to the Xgo new specifications; not published/pushed in this run. Separate and single-purpose.

- **Version:** v1000.0, shown in the app and page title.
- **Navigation:** left-hand scrolling icon rail; every rail button works (Top, the main sections, and Help/limits).
- **Phone-first:** responsive layout checked for no horizontal overflow at 390px wide; everything stays in line.
- **Honest demo limits:** Demo planner for a small set of sample Sunshine Coast markets — not live market, price or opening-hours data; check before you travel.
- **Local / privacy:** Your budget/list stay in this browser on this device (localStorage); no network calls.
- **How to use:** open `index.html` in a browser, use the left icon rail to jump between sections, and read the Help/limits note at the top. Run `node test.js` for the test suite.
- **Guide/promo:** step-by-step guide (`guide.png`) and promo video (`promo.mp4`) are referenced where they exist in the GitHub package; they are not added locally in this run.
- **Licence / permission rules:** All Rights Reserved © Joel Garland / Xgo (see `LICENSE`). Ask first / open an issue before coding, pull request only, at least 1 approval, and moelzy merges.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Market Day Planner uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: Milestone: v40.0 — 7-day market calendar (13 Dec 2026) - New "Next 7 days" calendar strip from the device….
