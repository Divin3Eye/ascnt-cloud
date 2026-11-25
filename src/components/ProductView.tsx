'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { brandOf, codPriceOf, designBySlug, inr, isPhone, needsPhone, OPTION_LABEL, optionsFor, PHONES, PRICES, priceOf, type Option } from '@/lib/catalog';
import { cart, savedPhone } from '@/lib/cart';
import { openCart, toast } from '@/lib/ui';

type View = 'front' | 'angle' | 'set' | 'detail' | 'charm' | 'photo';
const VIEW_LABEL: Record<View, string> = { front: 'Front', angle: 'Angle', set: 'Set', detail: 'Detail', charm: 'Keychain', photo: 'In hand' };

export default function ProductView({ slug }: { slug: string }) {
  const d = designBySlug(slug)!;
  const sp = useSearchParams();
  const opts = optionsFor(d);
  const qOpt = sp.get('option') as Option | null;
  const [option, setOption] = useState<Option>(qOpt && opts.includes(qOpt) ? qOpt : 'case');
  const [phone, setPhone] = useState('');
  const [brand, setBrand] = useState(Object.keys(PHONES)[0]);
  const [qty, setQty] = useState(1);
  const [err, setErr] = useState('');
  const views = useMemo<View[]>(() => (d.kcImg ? ['front', 'angle', 'set', 'detail', 'charm', 'photo'] : ['front', 'angle', 'detail', 'photo']), [d.kcImg]);
  const [view, setView] = useState<View>(option === 'keychain' ? 'charm' : option === 'set' ? 'set' : 'front');
  const addRef = useRef<HTMLButtonElement>(null);
  const [sticky, setSticky] = useState(false);

  // preselect the phone from the URL, or the one picked earlier anywhere on the site
  useEffect(() => {
    const p = sp.get('phone');
    const pick = isPhone(p) ? p : savedPhone.get();
    if (isPhone(pick)) { setPhone(pick); setBrand(brandOf(pick)); }
  }, [sp]);

  useEffect(() => {
    const el = addRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSticky(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const choose = (o: Option) => {
    setOption(o); setErr('');
    setView(o === 'keychain' ? 'charm' : o === 'set' ? 'set' : 'front');
    const url = new URL(window.location.href);
    if (o === 'case') url.searchParams.delete('option'); else url.searchParams.set('option', o);
    window.history.replaceState(null, '', url);
  };

  const add = () => {
    if (needsPhone(option) && !isPhone(phone)) { setErr('Pick your phone model so we print the right case.'); return; }
    cart.add({ slug: d.slug, option, phone: needsPhone(option) ? phone : undefined }, qty);
    if (needsPhone(option)) savedPhone.set(phone);
    toast(`Added ${d.name} ${OPTION_LABEL[option].toLowerCase()}${needsPhone(option) ? ` for ${phone}` : ''}`);
    openCart();
  };

  const price = priceOf(option) * qty;
  return (
    <>
      <div className="pdp">
        <div className="gallery">
          <div className="thumbs" role="group" aria-label="Views">
            {views.map((v) => (
              <button key={v} type="button" aria-pressed={view === v} aria-label={VIEW_LABEL[v]} onClick={() => setView(v)} style={{ ['--c' as string]: d.tint }}>
                {v === 'photo' ? <span className="ph">In hand</span> : (/* eslint-disable-next-line @next/next/no-img-element */ <img src={v === 'charm' ? d.kcImg! : d.caseImg} alt="" />)}
              </button>
            ))}
          </div>
          <div className="viewer" style={{ ['--c' as string]: d.tint }}>
            <div key={view} className="view-anim" style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
              {/* eslint-disable @next/next/no-img-element */}
              {view === 'front' && <img className="v-front" src={d.caseImg} alt={`${d.name} glass case, front, render`} />}
              {view === 'angle' && <img className="v-angle" src={d.caseImg} alt={`${d.name} glass case, angled, render`} />}
              {view === 'detail' && <img className="v-detail" src={d.caseImg} alt={`${d.name} glass case, close-up of the art, render`} />}
              {view === 'charm' && d.kcImg && <img className="v-charm" src={d.kcImg} alt={`${d.name} keychain, render`} />}
              {view === 'set' && d.kcImg && <><img className="v-set-case" src={d.caseImg} alt={`${d.name} set: case`} /><img className="v-set-kc" src={d.kcImg} alt={`${d.name} set: keychain`} /></>}
              {view === 'photo' && <div className="v-photo"><b>Real photos at launch</b><span>This spot is for a photo of the real piece in hand, once samples arrive.</span></div>}
              {/* eslint-enable @next/next/no-img-element */}
            </div>
            <span className="viewer-note">Render · {VIEW_LABEL[view]}</span>
          </div>
        </div>

        <div className="buy">
          <div>
            <p className="eyebrow">{d.series} · Drop 01</p>
            <h1>{d.name}</h1>
            <p className="by">Original art by ASCNT</p>
          </div>
          <p className="blurb">{d.blurb}</p>

          <div className="price-block" aria-live="polite">
            <span className="now">{inr(price)}</span>
            {option === 'set' && <s>{inr(PRICES.setCompareAt * qty)}</s>}
            <span className="cod">paid online · {inr(codPriceOf(option) * qty)} cash on delivery · free shipping</span>
          </div>

          <div>
            <p className="field-label"><span>Choose</span>{option === 'set' && <span>You save ₹{(PRICES.setCompareAt - PRICES.set) * qty}</span>}</p>
            <div className="opts" role="radiogroup" aria-label="What to buy">
              {(['case', 'keychain', 'set'] as Option[]).map((o) => (
                <button key={o} type="button" role="radio" className="opt-tile" aria-checked={option === o} disabled={!opts.includes(o)} onClick={() => choose(o)}>
                  <b>{o === 'case' ? 'Case' : o === 'keychain' ? 'Keychain' : 'Set'}</b>
                  <span>{inr(PRICES[o])}</span>
                  {o === 'set' && opts.includes(o) && <small>Save ₹49</small>}
                  {!opts.includes(o) && o !== 'case' && <small style={{ color: 'var(--text-3)' }}>Not for this design</small>}
                </button>
              ))}
            </div>
          </div>

          {needsPhone(option) && (
            <div>
              <p className="field-label"><span>Your phone</span></p>
              <div className="brand-seg" role="group" aria-label="Phone brand">
                {Object.keys(PHONES).map((b) => (
                  <button key={b} type="button" aria-pressed={brand === b} onClick={() => { setBrand(b); if (brandOf(phone) !== b) setPhone(''); }}>{b.replace('Apple ', '').replace('Samsung ', '')}</button>
                ))}
              </div>
              <label className="sr-only" htmlFor="model">Phone model</label>
              <select id="model" className="select" value={phone} aria-invalid={!!err} onChange={(e) => { setPhone(e.target.value); setErr(''); }}>
                <option value="">Select your {brand.replace('Apple ', '')} model</option>
                {PHONES[brand].map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
              {err && <p className="hint-err" role="alert">{err}</p>}
            </div>
          )}

          <div className="buy-row">
            <div className="stepper" role="group" aria-label="Quantity">
              <button type="button" aria-label="One less" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1}>−</button>
              <span aria-live="polite">{qty}</span>
              <button type="button" aria-label="One more" onClick={() => setQty((q) => Math.min(10, q + 1))} disabled={qty >= 10}>+</button>
            </div>
            <button ref={addRef} type="button" className="btn btn-lime" onClick={add}>Add to bag · {inr(price)}</button>
          </div>

          <div className="promises">
            <p>Free shipping anywhere in India.</p>
            <p>Printed to order for your exact model.</p>
            <p>Arrives damaged or misprinted? We replace it within 7 days.</p>
            <p>Pay online to save ₹50 a piece, or pay cash on delivery.</p>
          </div>

          <dl className="specs">
            {option !== 'keychain' && <><dt>Case</dt><dd>Toughened glass back, soft TPU edges, glossy fade-resistant print.</dd></>}
            {option !== 'case' && d.kcImg && <><dt>Keychain</dt><dd>Clear acrylic, printed on both sides, steel ring.</dd></>}
            <dt>Art</dt><dd>Original, drawn in-house. No official characters or studio logos.</dd>
            <dt>Made</dt><dd>Printed to order in India.</dd>
          </dl>
        </div>
      </div>

      <div className={`sticky-buy${sticky ? ' show' : ''}`} aria-hidden={!sticky}>
        <p>{d.name}<small>{OPTION_LABEL[option]} · {inr(price)}</small></p>
        <button type="button" className="btn btn-lime" tabIndex={sticky ? 0 : -1} onClick={() => { if (needsPhone(option) && !isPhone(phone)) { addRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }); setErr('Pick your phone model so we print the right case.'); } else add(); }}>Add to bag</button>
      </div>
    </>
  );
}
