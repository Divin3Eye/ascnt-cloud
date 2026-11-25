'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { brandOf, codPriceOf, designBySlug, inr, isPhone, needsPhone, optionsFor, PHONES, PRICES, priceOf, type Option } from '@/lib/catalog';
import { cart, savedPhone, usePhone } from '@/lib/cart';
import { added, pickPhone } from '@/lib/ui';

// only views that actually differ: the case, the set, the keychain, and a slot for a real in-hand photo
type View = 'front' | 'set' | 'charm' | 'photo';
const VIEW_LABEL: Record<View, string> = { front: 'Case', set: 'Set', charm: 'Keychain', photo: 'In hand' };
const OPT_NAME: Record<Option, string> = { case: 'Case', keychain: 'Keychain', set: 'Set' };
const BRANDS = Object.keys(PHONES);
const SHORT: Record<string, string> = { 'Apple iPhone': 'iPhone', 'Samsung Galaxy': 'Samsung', OnePlus: 'OnePlus' };

export default function ProductView({ slug }: { slug: string }) {
  const d = designBySlug(slug)!;
  const sp = useSearchParams();
  const opts = optionsFor(d);
  const qOpt = sp.get('option') as Option | null;
  const [option, setOption] = useState<Option>(qOpt && opts.includes(qOpt) ? qOpt : 'case');
  const phone = usePhone();
  const [brand, setBrand] = useState(BRANDS[0]);
  const views = useMemo<View[]>(() => (d.kcImg ? ['front', 'set', 'charm', 'photo'] : ['front', 'photo']), [d.kcImg]);
  const [view, setView] = useState<View>(option === 'keychain' ? 'charm' : option === 'set' ? 'set' : 'front');

  // a phone in the URL (from the shop page) becomes the saved phone; the brand follows the saved phone
  useEffect(() => {
    const p = sp.get('phone');
    if (isPhone(p)) savedPhone.set(p);
  }, [sp]);
  useEffect(() => { if (phone) setBrand(brandOf(phone)); }, [phone]);

  // the pinned bar is always on screen on phones: keep the toast above it
  useEffect(() => {
    const root = document.documentElement;
    const mq = window.matchMedia('(max-width: 820px)');
    const set = () => root.style.setProperty('--pin-h', mq.matches ? '76px' : '0px');
    set();
    mq.addEventListener('change', set);
    return () => { mq.removeEventListener('change', set); root.style.removeProperty('--pin-h'); };
  }, []);

  const choose = (o: Option) => {
    setOption(o);
    setView(o === 'keychain' ? 'charm' : o === 'set' ? 'set' : 'front');
    const url = new URL(window.location.href);
    if (o === 'case') url.searchParams.delete('option'); else url.searchParams.set('option', o);
    window.history.replaceState(null, '', url);
  };

  const price = priceOf(option);
  // the brand menu can be moved off the saved phone; until a model is picked again, Add asks instead of guessing
  const chosen = phone && brandOf(phone) === brand ? phone : null;
  const add = async () => {
    const need = needsPhone(option);
    const p = need ? chosen ?? (await pickPhone()) : null;
    if (need && !p) return;
    cart.add({ slug: d.slug, option, phone: need ? p! : undefined });
    added(`${d.name} ${OPT_NAME[option].toLowerCase()}${need ? ` for ${p}` : ''}`);
  };

  const forWhat = needsPhone(option) ? (chosen ? `for ${chosen}` : 'pick your phone') : 'fits any phone';
  return (
    <>
      <div className="pdp">
        <div className="gallery">
          <div className="viewer" style={{ ['--c' as string]: d.tint }}>
            <div key={view} className="view-anim">
              {/* eslint-disable @next/next/no-img-element */}
              {view === 'front' && <img className="v-front" src={d.caseImg} alt={`${d.name} glass case, render`} />}
              {view === 'charm' && d.kcImg && <img className="v-charm" src={d.kcImg} alt={`${d.name} keychain, render`} />}
              {view === 'set' && d.kcImg && <><img className="v-set-case" src={d.caseImg} alt={`${d.name} set: case`} /><img className="v-set-kc" src={d.kcImg} alt={`${d.name} set: keychain`} /></>}
              {view === 'photo' && <div className="v-photo"><b>Real photos at launch</b><span>This spot is for a photo of the real piece in hand, once samples arrive.</span></div>}
              {/* eslint-enable @next/next/no-img-element */}
            </div>
            <span className="viewer-note">Render</span>
            <div className="thumbs" role="group" aria-label="Views">
              {views.map((v) => (
                <button key={v} type="button" aria-pressed={view === v} aria-label={VIEW_LABEL[v]} onClick={() => setView(v)} style={{ ['--c' as string]: d.tint }}>
                  {v === 'photo' ? <span className="ph">In hand</span> : (/* eslint-disable-next-line @next/next/no-img-element */ <img src={v === 'charm' ? d.kcImg! : d.caseImg} alt="" />)}
                  {v === 'set' && (/* eslint-disable-next-line @next/next/no-img-element */ <img className="t-kc" src={d.kcImg!} alt="" />)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="buy">
          <div className="buy-top">
            <p className="eyebrow">{d.series}</p>
            <h1>{d.name}</h1>
            <div className="price-block" aria-live="polite">
              <span className="now">{inr(price)}</span>
              {option === 'set' && <s>{inr(PRICES.setCompareAt)}</s>}
              {option === 'set' && <span className="save">Save ₹{PRICES.setCompareAt - PRICES.set}</span>}
            </div>
            <p className="price-note">Incl. taxes · free shipping · COD available</p>
          </div>

          <div className="opts" role="radiogroup" aria-label="What to buy">
            {(['case', 'set', 'keychain'] as Option[]).map((o) => (
              <button key={o} type="button" role="radio" className="opt-tile" aria-checked={option === o} disabled={!opts.includes(o)} onClick={() => choose(o)}>
                <b>{OPT_NAME[o]}</b>
                <span>{opts.includes(o) ? inr(PRICES[o]) : 'Not for this design'}</span>
              </button>
            ))}
          </div>

          {needsPhone(option) ? (
            <div className="model-row">
              <span className="model-label" id="model-label">Phone</span>
              <label className="sr-only" htmlFor="brand">Phone brand</label>
              <select id="brand" className="select" value={brand} aria-describedby="model-label" onChange={(e) => setBrand(e.target.value)}>
                {BRANDS.map((b) => <option key={b} value={b}>{SHORT[b]}</option>)}
              </select>
              <label className="sr-only" htmlFor="model">Phone model</label>
              <select id="model" className="select" value={chosen ?? ''} aria-describedby="model-label" onChange={(e) => savedPhone.set(e.target.value)}>
                <option value="" disabled>Choose model</option>
                {PHONES[brand].map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
          ) : (
            <p className="model-any">Keychains fit any phone, bag or set of keys.</p>
          )}

          <div className="buy-cta">
            <button type="button" className="btn btn-lime add-btn" onClick={add}>Add to bag · {inr(price)}</button>
            <ul className="promises">
              <li><b>Delivery:</b> printed to order, usually leaves the printer in 2–3 working days and arrives 2–5 days after that. Free across India.</li>
              <li><b>7-day replacement</b> if it arrives damaged or misprinted.</li>
              <li><b>Pay how you like:</b> UPI, card or netbanking, or cash on delivery for {inr(codPriceOf(option))} ({inr(PRICES.codExtraPerPiece)} more).</li>
            </ul>
          </div>

          <p className="blurb">{d.blurb}</p>

          <dl className="specs">
            {option !== 'keychain' && <><dt>Case</dt><dd>Toughened glass back, soft TPU edges, glossy fade-resistant print.</dd></>}
            {option !== 'case' && d.kcImg && <><dt>Keychain</dt><dd>Clear acrylic, printed on both sides, steel ring.</dd></>}
            <dt>Art</dt><dd>Original, drawn in-house by ASCNT. No official characters or studio logos.</dd>
            <dt>Made</dt><dd>Printed to order in India.</dd>
          </dl>
        </div>
      </div>

      {/* pinned on phones, always visible */}
      <div className="pin-buy">
        <p><b>{inr(price)}</b><small>{OPT_NAME[option]} · {forWhat}</small></p>
        <button type="button" className="btn btn-lime" onClick={add}>Add to bag</button>
      </div>
    </>
  );
}
