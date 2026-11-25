import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Contact', description: 'Get in touch with ASCNT.' };

export default function ContactPage() {
  return (
    <div className="wrap">
      <div className="page-top">
        <p className="eyebrow">Contact</p>
        <h1>Say hello</h1>
        <p className="lead">Questions about an order, a phone model or a design? Email is the quickest way to reach us.</p>
      </div>
      <div className="prose">
        <p style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 'clamp(28px, 4vw, 44px)', letterSpacing: '-0.03em', color: 'var(--text)' }}>
          <a href="mailto:hello@ascnt.in">hello@ascnt.in</a>
        </p>
        <p>For a damaged or misprinted piece, include your order number and a photo. See <Link href="/shipping-returns">shipping and returns</Link>.</p>
        <p className="draft">Placeholder address: hello@ascnt.in needs to be set up on the ascnt.in domain before launch.</p>
      </div>
    </div>
  );
}
