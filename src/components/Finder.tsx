'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ALL_PHONES, DESIGNS } from '@/lib/catalog';
import { savedPhone } from '@/lib/cart';
import { EVT } from '@/lib/ui';

const norm = (s: string) => s.toLowerCase().replace(/\s+/g, '');
const SETS = DESIGNS.filter((d) => d.kcImg).length;

export default function Finder() {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const results = useMemo(() => ALL_PHONES.filter((p) => !q || norm(p.brand + p.name).includes(norm(q))), [q]);
  const preview = useMemo(() => DESIGNS[(picked?.length ?? 0) % DESIGNS.length], [picked]);

  const close = () => {
    setShown(false);
    setTimeout(() => setOpen(false), 260);
    lastFocus.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    const onOpen = (e: Event) => {
      lastFocus.current = document.activeElement as HTMLElement;
      setQ(typeof (e as CustomEvent).detail === 'string' ? (e as CustomEvent<string>).detail : '');
      setActive(0); setPicked(null); setOpen(true);
      requestAnimationFrame(() => { setShown(true); inputRef.current?.focus(); });
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener(EVT.finder, onOpen);
    document.addEventListener('keydown', onKey);
    return () => { window.removeEventListener(EVT.finder, onOpen); document.removeEventListener('keydown', onKey); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`#fm-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const pick = (name: string) => { setPicked(name); savedPhone.set(name); };

  if (!open) return null;
  let lastBrand = '';
  return (
    <div className={`finder-modal${shown ? ' show' : ''}`} role="dialog" aria-modal="true" aria-label="Find your phone">
      <div className="fm-scrim" onClick={close} />
      <div className="fm-box">
        <div className="fm-top">
          <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="9" cy="9" r="5.8" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="m13.4 13.4 3.6 3.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
          <label className="sr-only" htmlFor="fmInput">Type your phone model</label>
          <input
            id="fmInput" ref={inputRef} type="text" placeholder="Type your phone model…" autoComplete="off" value={q}
            aria-activedescendant={results.length ? `fm-${active}` : undefined}
            onChange={(e) => { setQ(e.target.value); setActive(0); setPicked(null); }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
              if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
              if (e.key === 'Enter' && results[active]) { e.preventDefault(); pick(results[active].name); }
            }}
          />
          <button className="fm-esc" type="button" onClick={close}>esc</button>
        </div>
        <ul className="fm-list" role="listbox" aria-label="Phones" ref={listRef}>
          {!results.length && <li className="empty">No phone called “{q}” yet. We make cases for iPhone, Galaxy and OnePlus.</li>}
          {results.map((p, i) => {
            const head = p.brand !== lastBrand ? (lastBrand = p.brand) : null;
            return (
              <FragmentRow key={p.name} head={head}>
                <li className="opt" role="option" id={`fm-${i}`} aria-selected={i === active} onMouseEnter={() => setActive(i)} onClick={() => pick(p.name)}>
                  <span>{p.name}</span><small>{DESIGNS.length} designs</small>
                </li>
              </FragmentRow>
            );
          })}
        </ul>
        {picked && (
          <div className="fm-result">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview.caseImg} alt={`${preview.name} case, render`} />
            <div>
              <h3>Drop 01 for {picked}</h3>
              <p>{DESIGNS.length} glass cases from ₹449, and {SETS} matched sets at ₹599. We’ll remember your model.</p>
              <Link className="btn btn-lime" href={`/shop?phone=${encodeURIComponent(picked)}`} onClick={close}>See every design</Link>
            </div>
          </div>
        )}
        <div className="fm-foot"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> select</span><span><kbd>esc</kbd> close</span></div>
      </div>
    </div>
  );
}

function FragmentRow({ head, children }: { head: string | null; children: React.ReactNode }) {
  return (
    <>
      {head && <li className="grp" role="presentation">{head}</li>}
      {children}
    </>
  );
}
