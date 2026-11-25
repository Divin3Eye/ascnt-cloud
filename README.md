# ASCNT store

Next.js 16 (App Router) store for ASCNT: glass phone cases, acrylic keychains and matched sets.
Light design, India only. **Payments are in TEST MODE**: nothing in this project takes real money.

## Run it

```bash
npm install
npm run dev        # http://localhost:4320 (live reload)
npm run build      # production build
npm run start      # serve the production build on :4320
```

## Pages

| Route | What it is |
|---|---|
| `/` | Landing: lime hero with phone search, product cards, the studio (pick a cover, swing the charm), how it works, spin the drop, finder demo, FAQ, drop list |
| `/shop` | All products. Filters live in the URL: `type` (case, set, keychain, earbud), `series`, `sort`, `phone` |
| `/shop/[design]` | Product page with Case / Keychain / Set options and a phone-model picker. `?option=set` preselects |
| `/shop/cloud-earbud-case` | Earbud case, coming soon (can't be bought) |
| `/checkout` | India-only checkout (10-digit mobile, state list, 6-digit PIN), online or cash on delivery |
| `/order/[id]` | Confirmation for a test order (stored in the shopper's browser only) |
| `/about`, `/faq`, `/shipping-returns`, `/contact`, `/privacy`, `/terms` | Info pages. Policies are marked **draft** |

The bag is a slide-out drawer (saved in the browser). `Ctrl K` / `⌘ K` opens the phone finder anywhere.

## Where things live

- `src/lib/catalog.ts`: designs, prices, phone models, Indian states. Change prices here only.
- `src/lib/cart.ts`: the bag (localStorage) and totals. COD adds ₹50 per piece.
- `src/lib/payments.ts`: the test-mode switch and the steps to go live.
- `src/app/landing-markup.ts` + `src/components/LandingEffects.tsx`: the landing page markup and its animations.
- `src/app/globals.css`: the design system. `src/app/store.css`: shop, product, bag, checkout and info pages.
- `public/assets/`: product renders (SVG). `public/ascnt-logo-ink.png`: dark one-colour logo made from the supplied logo file.

## Prices (from the brief)

Case ₹449 (COD ₹499) · Keychain ₹199 (₹249) · Set ₹599 (₹649, compare-at ₹648) · Earbud case ₹349 (₹399), coming soon. Shipping free.

## Not done here: the owner's launch checklist

1. **Domain**: buy `ascnt.in` yourself and point it at Vercel.
2. **Hosting**: deploy from your own Vercel account. Search engines are blocked on every deploy except Vercel production.
3. **Payments**: Razorpay account + KYC, keys in Vercel env vars (see `.env.example` and `src/lib/payments.ts`), a server route to create and verify payments, then `NEXT_PUBLIC_PAYMENTS_LIVE=true`.
4. **Orders and printing**: orders are not saved on a server or sent to the printer yet. Needs a database and the print partner's API (Qikink SKUs per phone model).
5. **Email**: set up `hello@ascnt.in`, and connect the drop-list form to an email service (it currently saves nothing and says so).
6. **Policies**: have shipping, privacy and terms reviewed; confirm dispatch times with the printer.
7. **Photos**: replace the renders with photos of real samples (product pages have an "In hand" slot waiting).
8. **Checks**: a fluent reader for any Japanese text, and the font licences (Plus Jakarta Sans, Geist, Geist Mono are OFL).
