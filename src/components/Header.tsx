'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useCart, totals, usePhone } from '@/lib/cart';
import { EVT, openCart, pickPhone } from '@/lib/ui';

const LINKS = [
  { href: '/shop', label: 'Drop 01' },
  { href: '/shop?type=case', label: 'Cases' },
  { href: '/shop?type=keychain', label: 'Keychains' },
  { href: '/shop?type=set', label: 'Sets' },
  { href: '/#studio', label: 'Studio' },
  { href: '/about', label: 'About' },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const home = pathname === '/';
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const phone = usePhone();
  const items = useCart();
  const count = totals(items).pieces;
  const [bump, setBump] = useState(0);
  const prev = useRef(count);

  useEffect(() => {
    if (count > prev.current) setBump((b) => b + 1);
    prev.current = count;
  }, [count]);

  useEffect(() => {
    const nav = navRef.current!;
    const setH = () => document.documentElement.style.setProperty('--head-h', nav.offsetHeight + 'px');
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pickPhone(); }
      if (e.key === 'Escape') setOpen(false);
    };
    const onNavigate = (e: Event) => router.push((e as CustomEvent<string>).detail);
    setH(); onScroll();
    window.addEventListener('resize', setH);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKey);
    window.addEventListener(EVT.navigate, onNavigate);
    return () => {
      window.removeEventListener('resize', setH);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener(EVT.navigate, onNavigate);
    };
  }, [router]);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header ref={navRef} className={`nav${scrolled ? ' is-scrolled' : ''}${home ? '' : ' nav-solid'}`} id="nav">
        <Link className="brand" href="/" aria-label="ASCNT home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ascnt-logo-ink.png" alt="ASCNT" width={417} height={193} />
        </Link>
        <nav className="nav-links" aria-label="Main">
          {LINKS.map((l) => <Link key={l.label} href={l.href}>{l.label}</Link>)}
        </nav>
        <div className="nav-actions">
          <button className={`launch${phone ? ' has-phone' : ''}`} type="button" onClick={() => pickPhone()} aria-label={phone ? `Your phone: ${phone}. Change` : 'Pick your phone'}>
            <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="5.5" y="2.5" width="9" height="15" rx="2.2" fill="none" stroke="currentColor" strokeWidth="1.5" /><circle cx="8.2" cy="5.6" r="1" fill="currentColor" /></svg>
            <span className="launch-txt">{phone ?? 'Pick your phone'}</span>
            <svg className="launch-caret" viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 8 10 12.5 14.5 8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button className="icon-btn bag" type="button" aria-label={`Bag, ${count} item${count === 1 ? '' : 's'}`} onClick={openCart}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 11.2a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3L5 8Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
            <span key={bump} className={`bag-count${count ? ' has' : ''}${bump ? ' bump' : ''}`}>{count}</span>
          </button>
          <button className="icon-btn menu-btn" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span /><span />
          </button>
        </div>
      </header>

      <div className={`sheet${open ? ' open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {LINKS.map((l) => <Link key={l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>)}
          <Link href="/faq" onClick={() => setOpen(false)}>Questions</Link>
        </nav>
        <button className="btn btn-lime" type="button" onClick={() => { setOpen(false); pickPhone(); }}>{phone ? `Phone: ${phone} · change` : 'Pick your phone'}</button>
      </div>
    </>
  );
}
