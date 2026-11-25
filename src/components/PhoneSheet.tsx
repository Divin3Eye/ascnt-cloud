'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ALL_PHONES, brandOf, PHONES } from '@/lib/catalog';
import { savedPhone, usePhone } from '@/lib/cart';
import { EVT } from '@/lib/ui';

const BRANDS = Object.keys(PHONES);
const SHORT: Record<string, string> = { 'Apple iPhone': 'iPhone', 'Samsung Galaxy': 'Samsung Galaxy', OnePlus: 'OnePlus' };
const norm = (s: string) => s.toLowerCase().replace(/\s+/g, '');

/** Pick your phone once: a bottom sheet (brand → model) that saves the model for the whole site. */
export default function PhoneSheet() {
  const phone = usePhone();
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const [brand, setBrand] = useState<string | null>(null);
  const [q, setQ] = useState('');
  const resolver = useRef<((v: string | null) => void) | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  const finish = (value: string | null) => {
    resolver.current?.(value);
    resolver.current = null;
    setShown(false);
    setTimeout(() => setOpen(false), 320);
    lastFocus.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    const onOpen = (e: Event) => {
      resolver.current?.(null);
      resolver.current = (e as CustomEvent<(v: string | null) => void>).detail ?? null;
      lastFocus.current = document.activeElement as HTMLElement;
      const current = savedPhone.get();
      setBrand(current ? brandOf(current) : null);
      setQ('');
      setOpen(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    };
    window.addEventListener(EVT.phone, onOpen);
    return () => window.removeEventListener(EVT.phone, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') finish(null); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    if (shown) boxRef.current?.querySelector<HTMLElement>('[aria-current="true"], .ps-brand, .ps-model')?.focus({ preventScroll: true });
  }, [shown, brand]);

  const results = useMemo(() => (q.trim() ? ALL_PHONES.filter((p) => norm(p.brand + p.name).includes(norm(q))) : []), [q]);

  const choose = (name: string) => { savedPhone.set(name); finish(name); };

  if (!open) return null;
  const models = brand ? PHONES[brand] : [];
  return (
    <div className={`psheet${shown ? ' show' : ''}`} role="dialog" aria-modal="true" aria-labelledby="ps-title">
      <div className="ps-scrim" onClick={() => finish(null)} />
      <div className="ps-box" ref={boxRef}>
        <div className="ps-grab" aria-hidden="true" />
        <div className="ps-head">
          {brand && !q ? (
            <button type="button" className="ps-back" onClick={() => setBrand(null)} aria-label="Back to brands">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4.5 6.5 10l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          ) : null}
          <h2 id="ps-title">{brand && !q ? `Which ${SHORT[brand]}?` : 'Which phone do you have?'}</h2>
          <button type="button" className="ps-close" onClick={() => finish(null)} aria-label="Close">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
        </div>
        <p className="ps-sub">Every case is printed for your exact model. We’ll remember it. Keychains fit any phone.</p>

        <label className="sr-only" htmlFor="ps-q">Search your phone model</label>
        <input id="ps-q" className="input ps-q" type="search" placeholder="Or type your model, e.g. iPhone 15" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && results[0]) { e.preventDefault(); choose(results[0].name); } }} />

        <div className="ps-body">
          {q.trim() ? (
            results.length ? (
              <div className="ps-models">
                {results.map((p) => (
                  <button key={p.name} type="button" className="ps-model" aria-current={p.name === phone} onClick={() => choose(p.name)}>{p.name}</button>
                ))}
              </div>
            ) : <p className="ps-none">No match for “{q}”. We make cases for iPhone, Samsung Galaxy and OnePlus.</p>
          ) : brand ? (
            <div className="ps-models">
              {models.map((m) => (
                <button key={m} type="button" className="ps-model" aria-current={m === phone} onClick={() => choose(m)}>{m}</button>
              ))}
            </div>
          ) : (
            <div className="ps-brands">
              {BRANDS.map((b) => (
                <button key={b} type="button" className="ps-brand" aria-current={!!phone && brandOf(phone) === b} onClick={() => setBrand(b)}>
                  <span>{SHORT[b]}</span><small>{PHONES[b].length} models</small>
                  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 4.5 13.5 10 8 15.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
