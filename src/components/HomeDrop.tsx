'use client';

import Link from 'next/link';
import { useState } from 'react';
import { DESIGNS, EARBUD, inr, needsPhone, PRICES, productHref, type Design, type Option } from '@/lib/catalog';
import { cart, usePhone } from '@/lib/cart';
import { added, pickPhone } from '@/lib/ui';

type Tab = 'case' | 'set' | 'keychain';
const TABS: [Tab, string][] = [['case', 'Cases'], ['set', 'Sets'], ['keychain', 'Keychains']];
const LIST: Record<Tab, Design[]> = {
  case: DESIGNS,
  set: DESIGNS.filter((d) => d.kcImg),
  keychain: DESIGNS.filter((d) => d.kcImg),
};
const WHAT: Record<Option, string> = { case: 'case', set: 'set', keychain: 'keychain' };

/** Products right under the hero: Cases / Sets / Keychains chips and a 2-column grid with prices and quick add. */
export default function HomeDrop() {
  const [tab, setTab] = useState<Tab>('case');
  const phone = usePhone();

  const quickAdd = async (d: Design, option: Option) => {
    let p = phone;
    if (needsPhone(option) && !p) p = await pickPhone();
    if (needsPhone(option) && !p) return;
    cart.add({ slug: d.slug, option, phone: needsPhone(option) ? p! : undefined });
    added(`${d.name} ${WHAT[option]}${needsPhone(option) ? ` for ${p}` : ''}`);
  };

  return (
    <section className="drop" id="drop" aria-labelledby="drop-title">
      <div className="drop-head">
        <h2 id="drop-title">Drop 01</h2>
        {/* the hero and the header already ask; once a phone is known, say which one the prices are for */}
        {phone && <button type="button" className="drop-phone" onClick={() => pickPhone()}>For <b>{phone}</b> · change</button>}
      </div>

      <div className="drop-tabs" role="group" aria-label="Show">
        {TABS.map(([t, label]) => (
          <button key={t} type="button" className="fchip" aria-pressed={tab === t} onClick={() => setTab(t)}>
            {label} <small>{LIST[t].length}</small>
          </button>
        ))}
      </div>

      <div className="drop-grid">
        {LIST[tab].map((d) => {
          const price = PRICES[tab];
          const sub = tab === 'keychain' ? 'Keychain · fits any phone' : `${tab === 'set' ? 'Case + keychain' : 'Glass case'}${phone ? ` · for ${phone}` : ''}`;
          return (
            <div key={d.slug + tab} className="card">
              <Link href={productHref(d.slug, tab)} className="card-link">
                <div className={`card-art${tab === 'set' ? ' is-set' : ''}`} style={{ ['--c' as string]: d.tint }}>
                  {/* eslint-disable @next/next/no-img-element */}
                  {tab === 'keychain'
                    ? <img className="kc-only" src={d.kcImg!} alt={`${d.name} keychain, render`} loading="lazy" />
                    : <img src={d.caseImg} alt={`${d.name} case, render`} loading="lazy" />}
                  {tab === 'set' && <img className="kc-over" src={d.kcImg!} alt="" loading="lazy" />}
                  {/* eslint-enable @next/next/no-img-element */}
                  {tab === 'set' && <span className="card-tag lime">Save ₹49</span>}
                  {tab === 'case' && d.kcImg && <span className="card-tag soft">Set available</span>}
                </div>
                <div className="card-body">
                  <p className="card-name">{d.name}</p>
                  <p className="card-sub">{sub}</p>
                  <p className="card-price">{inr(price)}{tab === 'set' && <s>{inr(PRICES.setCompareAt)}</s>}</p>
                </div>
              </Link>
              <button type="button" className="qadd" onClick={() => quickAdd(d, tab)}
                aria-label={`Add ${d.name} ${WHAT[tab]} to bag${tab !== 'keychain' && !phone ? ' (pick your phone first)' : ''}`}>
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4.5v11M4.5 10h11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              </button>
            </div>
          );
        })}
      </div>

      <div className="drop-foot">
        <Link className="btn btn-ghost" href="/shop">See all of Drop 01</Link>
        <Link className="drop-soon" href={`/shop/${EARBUD.slug}`} prefetch={false}>Coming soon: earbud cases, cut to match · {inr(EARBUD.price)}</Link>
      </div>
    </section>
  );
}
