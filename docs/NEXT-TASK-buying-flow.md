# Next task: rebuild the buying flow (approved by Sumit, all seven fixes)

Goal: buying a case on ASCNT should feel as easy as Casetify or DailyObjects, **without changing the
approved look** (light theme, lime #C6D936 accent, the ink logo `public/ascnt-logo-ink.png`, Plus Jakarta
Sans / Geist / Geist Mono, the hero with lime light and sunlight shafts, the Studio with the swinging charm).
Payments stay in TEST MODE. Do not deploy, buy anything, or add real keys.

## Why (what a customer hit, measured on a 390×844 phone)

- Home page is ~13,700 px (~16 screens); the first full product browse ("Spin the drop") starts ~8 screens down.
- Hero shows black silhouettes for ~3 s (`LIGHT_DELAY`/`LIGHT_DUR` in `LandingEffects.tsx`) and the headline animates in.
- Every section fades in on scroll (`[data-reveal]`, `[data-split]`), and lime buttons are "magnetic" (move toward the cursor).
- The phone model is asked in three places (hero search, Ctrl K finder, brand tabs + dropdown on the product page); the error only shows after tapping Add.
- Product page on mobile: title at ~695 px, price ~855 px, phone picker ~1285 px, Add button ~1359 px. 4 of 6 thumbnails are the same render.
- The bag drawer auto-opens after every add.
- Many tiny mono uppercase labels.

## Reference patterns (checked on 25 Nov 2026)

- **Casetify (mobile):** category circles right under the hero; 2-column grid with a quick-add icon per card; product page shows name, price, "Free Shipping", "Estimated delivery" on the first screen; device picker is one compact row (brand | model) prefilled; **Add To Cart pinned to the bottom at all times**.
- **DailyObjects (India):** shop by phone model ("Model: iPhone 15 ›" at the top of the list, cards say "for iPhone 15"); price "inclusive of all taxes"; model prefilled; **pinned ADD TO CART**.
- **Pinterest pins (logged out, 2 visible):** hero → shop by category → product grid with prices almost immediately.

## The seven fixes

1. **Products right under the hero.** After the hero: Cases / Sets / Keychains chips, then a 2-column grid of the designs with prices (link to product pages; quick add when a phone is known). Keep the Studio, but move it below the grid. Cut or merge slower sections (finder demo, "Built like the art matters", small-print tiles → one compact trust strip; keep FAQ short). Target: mobile home under ~8 screens.
2. **Calmer motion.** Hero headline and products visible immediately (keep at most a ~0.6 s light sweep). Scrolling never hides content: drop or neutralise scroll reveals and split-word reveals. Remove magnetic buttons. Keep the swinging charm and the spin ring.
3. **Pick your phone once.** A phone chip in the header ("iPhone 15 ▾" / "Pick your phone"). When a phone is needed and none is saved, a bottom sheet asks brand → model (reuse `PHONES` in `src/lib/catalog.ts`; save with `savedPhone` in `src/lib/cart.ts`). Every card and page then says "for iPhone 15". Keychains never need a phone.
4. **Product page like the best stores.** Image ~55% of the first screen; then name, price, "incl. taxes · free shipping · COD available" on the first screen; one-row model picker prefilled; **pinned Add to bag bar always visible on mobile**; only distinct views (front, set, keychain, in-hand slot). Move delivery promise + 7-day replacement directly under the button.
5. **Gentle add feedback.** Show "Added · View bag" (toast with a button) instead of auto-opening the drawer; the bag icon count still bumps.
6. **Faster checkout.** PIN code first; auto-fill city and state from it (e.g. the free India Post lookup `https://api.postalpincode.in/pincode/{pin}`; fall back to manual if it fails); fewer fields; UPI / online first. Keep validation and the TEST MODE strip.
7. **Easier reading.** Fewer tiny all-caps mono labels; body text at least 15–16 px; keep mono only for prices and a few tags.

## Done when

- `npm run build` passes; no console errors.
- Checked at 390×844 and desktop: home under ~8 screens on mobile, product page shows price + Add on the first screen, full test purchase works (phone sheet → add → bag → checkout with PIN autofill → order page).
- Committed on a branch with a clear message. Nothing deployed.
