// Payments stay in TEST MODE until the owner sets NEXT_PUBLIC_PAYMENTS_LIVE=true
// AND adds a live Razorpay key. Nothing in this project takes real money.
export const PAYMENTS_LIVE =
  process.env.NEXT_PUBLIC_PAYMENTS_LIVE === 'true' && !!process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

/*
  Going live later (owner's job, not done here):
  1. Create a Razorpay account, finish KYC, get live keys.
  2. Add NEXT_PUBLIC_RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in Vercel project settings (never in code).
  3. Add a server route that creates a Razorpay order with the secret, and verify the payment
     signature on the server before marking an order paid.
  4. Only then set NEXT_PUBLIC_PAYMENTS_LIVE=true.
*/
