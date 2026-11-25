import Link from 'next/link';
import { PAYMENTS_LIVE } from '@/lib/payments';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="foot-top">
        <Link className="foot-brand" href="/" aria-label="ASCNT home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ascnt-logo-ink.png" alt="ASCNT" width={417} height={193} />
        </Link>
        <p className="foot-say">Say it like “accent.”<br />The finishing touch.</p>
      </div>
      <div className="foot-cols">
        <div>
          <h3>Shop</h3>
          <Link href="/shop">Drop 01</Link>
          <Link href="/shop?type=case">Glass cases</Link>
          <Link href="/shop?type=keychain">Keychains</Link>
          <Link href="/shop?type=set">Matched sets</Link>
          <Link href="/shop/cloud-earbud-case">Earbud cases · soon</Link>
        </div>
        <div>
          <h3>Help</h3>
          <Link href="/faq">Questions</Link>
          <Link href="/shipping-returns">Shipping and returns</Link>
          <Link href="/contact">Contact</Link>
          <a href="mailto:hello@ascnt.in">hello@ascnt.in</a>
        </div>
        <div>
          <h3>ASCNT</h3>
          <Link href="/about">About</Link>
          <Link href="/#studio">Studio</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
        <div>
          <h3>Pay with</h3>
          <p>UPI · Cards · Netbanking · Cash on delivery</p>
          {!PAYMENTS_LIVE && <p className="foot-test">Test mode: payments are not live yet.</p>}
        </div>
      </div>
      <div className="foot-base">
        <span>© 2026 ASCNT · Made in India · Ships in India only</span>
        <span>Original art. No official characters.</span>
      </div>
    </footer>
  );
}
