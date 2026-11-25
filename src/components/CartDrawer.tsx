'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { cart, itemKey, totals, useCart } from '@/lib/cart';
import { designBySlug, inr, OPTION_LABEL, PRICES, priceOf, productHref } from '@/lib/catalog';
import { PAYMENTS_LIVE } from '@/lib/payments';
import { EVT } from '@/lib/ui';

export default function CartDrawer() {
  const [open, setOpen] = useState(false);
  const items = useCart();
  const pathname = usePathname();
  const t = totals(items);

  useEffect(() => {
    const on = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener(EVT.cart, on);
    document.addEventListener('keydown', onKey);
    return () => { window.removeEventListener(EVT.cart, on); document.removeEventListener('keydown', onKey); };
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <div className={`drawer${open ? ' open' : ''}`} aria-hidden={!open}>
      <div className="drawer-scrim" onClick={() => setOpen(false)} />
      <aside className="drawer-box" role="dialog" aria-modal="true" aria-label="Your bag">
        <div className="drawer-head">
          <h2>Bag <small>{t.pieces} {t.pieces === 1 ? 'piece' : 'pieces'}</small></h2>
          <button className="icon-btn" type="button" aria-label="Close bag" onClick={() => setOpen(false)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
        </div>
        {!PAYMENTS_LIVE && <p className="test-strip">Test mode · payments are not live</p>}

        {!items.length ? (
          <div className="drawer-empty">
            <p>Your bag is empty.</p>
            <Link className="btn btn-lime" href="/shop" onClick={() => setOpen(false)}>Shop Drop 01</Link>
          </div>
        ) : (
          <>
            <ul className="drawer-items">
              {items.map((it) => {
                const d = designBySlug(it.slug)!;
                const k = itemKey(it);
                const canSet = it.option === 'case' && !!d.kcImg;
                return (
                  <li key={k} className="line">
                    <Link href={productHref(d.slug, it.option)} className="line-art" style={{ ['--c' as string]: d.tint }} onClick={() => setOpen(false)}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={it.option === 'keychain' ? d.kcImg! : d.caseImg} alt="" />
                      {it.option === 'set' && d.kcImg && (/* eslint-disable-next-line @next/next/no-img-element */ <img className="line-kc" src={d.kcImg} alt="" />)}
                    </Link>
                    <div className="line-info">
                      <p className="line-name">{d.name}</p>
                      <p className="line-meta">{OPTION_LABEL[it.option]}{it.phone ? ` · ${it.phone}` : ''}</p>
                      <div className="line-row">
                        <div className="stepper" role="group" aria-label={`Quantity of ${d.name}`}>
                          <button type="button" aria-label="One less" onClick={() => cart.setQty(k, it.qty - 1)}>−</button>
                          <span aria-live="polite">{it.qty}</span>
                          <button type="button" aria-label="One more" onClick={() => cart.setQty(k, it.qty + 1)} disabled={it.qty >= 10}>+</button>
                        </div>
                        <p className="line-price">{inr(priceOf(it.option) * it.qty)}</p>
                      </div>
                      {canSet && (
                        <button type="button" className="line-upsell" onClick={() => cart.makeSet(k)}>
                          Add the matching keychain · {inr(PRICES.set - PRICES.case)} more, save ₹{PRICES.setCompareAt - PRICES.set}
                        </button>
                      )}
                      <button type="button" className="line-remove" onClick={() => cart.remove(k)}>Remove</button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="drawer-foot">
              <div className="sum-row"><span>Subtotal, paid online</span><b>{inr(t.online)}</b></div>
              <div className="sum-row muted"><span>Shipping</span><span>Free</span></div>
              <div className="sum-row muted"><span>Cash on delivery instead</span><span>{inr(t.cod)}</span></div>
              {t.setSavings > 0 && <p className="sum-save">Your sets save you {inr(t.setSavings)}.</p>}
              <Link className="btn btn-lime drawer-cta" href="/checkout" onClick={() => setOpen(false)}>Checkout · {inr(t.online)}</Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
