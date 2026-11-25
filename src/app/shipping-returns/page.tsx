import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Shipping and returns', description: 'Free shipping across India, cash on delivery, and a 7-day replacement for anything damaged or misprinted.' };

export default function ShippingPage() {
  return (
    <div className="wrap">
      <div className="page-top">
        <p className="eyebrow">Help</p>
        <h1>Shipping and returns</h1>
      </div>
      <div className="prose">
        <h2>Shipping</h2>
        <ul>
          <li>Free on every order, anywhere in India. We don’t ship outside India yet.</li>
          <li>Every piece is printed to order for your exact phone model. Orders usually leave the printer within 2–3 working days and arrive 2–5 days after that.</li>
          <li>A keychain ordered with a case comes in the same parcel.</li>
        </ul>
        <h2>Paying</h2>
        <ul>
          <li>Pay online with UPI, a card or netbanking.</li>
          <li>Or pay cash on delivery, which costs ₹50 more per piece.</li>
        </ul>
        <h2>Damaged or misprinted</h2>
        <p>If anything arrives damaged or misprinted, email <a href="mailto:hello@ascnt.in">hello@ascnt.in</a> within 7 days of delivery with your order number and a photo. We’ll send a replacement.</p>
        <p>Because every case is printed for one person’s phone, we can’t take back pieces that arrive as ordered and in good shape.</p>
        <p className="draft">Draft policy: have this checked before launch, and confirm the dispatch times with the printer you use.</p>
        <p><Link href="/faq">More questions</Link></p>
      </div>
    </div>
  );
}
