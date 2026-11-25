import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Terms', description: 'The terms for buying from ASCNT.' };

export default function TermsPage() {
  return (
    <div className="wrap">
      <div className="page-top">
        <p className="eyebrow">Legal</p>
        <h1>Terms</h1>
      </div>
      <div className="prose">
        <p className="draft">Draft: this is a plain-language starting point, not legal advice. Have it reviewed before taking real orders.</p>
        <h2>Orders</h2>
        <p>Every piece is printed to order for the phone model you choose, so please check the model before you pay. Prices are in Indian rupees and include free shipping within India.</p>
        <h2>Paying</h2>
        <p>Paying online keeps the listed price. Cash on delivery costs ₹50 more per piece.</p>
        <h2>Replacements</h2>
        <p>If something arrives damaged or misprinted, see <Link href="/shipping-returns">shipping and returns</Link>.</p>
        <h2>The art</h2>
        <p>All designs are original ASCNT artwork. Please don’t copy or resell them.</p>
      </div>
    </div>
  );
}
