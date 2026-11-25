import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'About', description: 'ASCNT, said like “accent”: original-art glass cases, keychains and matched sets, printed to order in India.' };

export default function AboutPage() {
  return (
    <div className="wrap">
      <div className="about-hero">
        <div className="page-top">
          <p className="eyebrow">About ASCNT</p>
          <h1>Say it like “accent.”</h1>
          <p className="lead">An accent is the finishing touch: the small detail that finishes the look. ASCNT makes those details for your phone, your keys and your bag, and designs them to go together.</p>
        </div>
        <div className="about-art" aria-hidden="true">
          {/* eslint-disable @next/next/no-img-element */}
          <img className="a1" src="/assets/case-moon-cat-v3.svg" alt="" />
          <img className="a2" src="/assets/case-sakura-v3.svg" alt="" />
          <img className="a3" src="/assets/kc-moon-cat-v3.svg" alt="" />
          {/* eslint-enable @next/next/no-img-element */}
        </div>
      </div>

      <div className="values">
        <div><h3>Original art only</h3><p>Wind, ramen, neon alleys and moons, drawn in-house. Never a named character, never a studio’s logo.</p></div>
        <div><h3>Made to match</h3><p>Every cover has a keychain cut from the same art, so the whole look arrives in one parcel.</p></div>
        <div><h3>Printed to order in India</h3><p>Glass backs that don’t yellow like clear silicone, printed for your exact model and shipped free across India.</p></div>
      </div>

      <div className="prose" style={{ paddingBottom: 120 }}>
        <h2>Where it’s going</h2>
        <p>Drop 01 is glass cases, acrylic keychains and matched sets. Earbud cases cut to match are next. Every new drop goes to the drop list first.</p>
        <p><Link href="/shop">Shop Drop 01</Link> or <Link href="/contact">say hello</Link>.</p>
      </div>
    </div>
  );
}
