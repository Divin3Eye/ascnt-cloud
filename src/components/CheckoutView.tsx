'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { cart, itemKey, totals, useCart } from '@/lib/cart';
import { designBySlug, INDIAN_STATES, inr, OPTION_LABEL, PRICES, priceOf } from '@/lib/catalog';
import { newOrderId, orders } from '@/lib/orders';
import { PAYMENTS_LIVE } from '@/lib/payments';

type Pay = 'online' | 'cod';
interface Form { pin: string; city: string; state: string; line1: string; name: string; mobile: string }
const EMPTY: Form = { pin: '', city: '', state: '', line1: '', name: '', mobile: '' };
const ORDER: (keyof Form)[] = ['pin', 'city', 'state', 'line1', 'name', 'mobile'];

const validate = (f: Form) => {
  const e: Partial<Record<keyof Form, string>> = {};
  if (!/^[1-9]\d{5}$/.test(f.pin)) e.pin = 'Enter a 6-digit PIN code.';
  if (f.city.trim().length < 2) e.city = 'Enter your city or town.';
  if (!INDIAN_STATES.includes(f.state)) e.state = 'Choose your state.';
  if (f.line1.trim().length < 4) e.line1 = 'Enter your house number, street and area.';
  if (f.name.trim().length < 2) e.name = 'Enter the name for delivery.';
  if (!/^[6-9]\d{9}$/.test(f.mobile)) e.mobile = 'Enter a 10-digit Indian mobile number.';
  return e;
};

// India Post names a few states differently ("&" for "and", older spellings): match loosely
const key = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z]/g, '');
const STATE_BY_KEY = new Map(INDIAN_STATES.map((s) => [key(s), s]));
const ALIASES: Record<string, string> = { orissa: 'Odisha', pondicherry: 'Puducherry', uttaranchal: 'Uttarakhand', dadraandnagarhaveli: 'Dadra and Nagar Haveli and Daman and Diu', damananddiu: 'Dadra and Nagar Haveli and Daman and Diu' };
const matchState = (s: string) => STATE_BY_KEY.get(key(s)) ?? ALIASES[key(s)] ?? '';

type Lookup = 'idle' | 'loading' | 'found' | 'manual';

interface PostOffice { District?: string; State?: string }
async function lookupPin(pin: string, signal: AbortSignal): Promise<{ city: string; state: string } | null> {
  const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`, { signal });
  if (!res.ok) return null;
  const data = (await res.json()) as { Status?: string; PostOffice?: PostOffice[] | null }[];
  const po = data?.[0]?.Status === 'Success' ? data[0].PostOffice?.[0] : undefined;
  if (!po?.District || !po.State) return null;
  return { city: po.District, state: matchState(po.State) };
}

export default function CheckoutView() {
  const items = useCart();
  const router = useRouter();
  const [form, setForm] = useState<Form>(EMPTY);
  const [pay, setPay] = useState<Pay>('online');
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [placing, setPlacing] = useState(false);
  const [ready, setReady] = useState(false);
  const [lookup, setLookup] = useState<Lookup>('idle');
  const lookupAbort = useRef<AbortController | null>(null);
  useEffect(() => setReady(true), []);
  useEffect(() => () => lookupAbort.current?.abort(), []);
  const t = totals(items);
  const total = pay === 'online' ? t.online : t.cod;

  const findPin = async (pin: string) => {
    lookupAbort.current?.abort();
    const ac = new AbortController();
    lookupAbort.current = ac;
    const timer = setTimeout(() => ac.abort(), 6000);
    setLookup('loading');
    try {
      const hit = await lookupPin(pin, ac.signal);
      if (lookupAbort.current !== ac) return; // a newer PIN was typed meanwhile
      if (!hit) { setLookup('manual'); setErrors((x) => ({ ...x, pin: 'We couldn’t find that PIN code. Check it, or fill in your city and state below.' })); return; }
      setForm((f) => ({ ...f, city: hit.city, state: hit.state || f.state }));
      setErrors((x) => ({ ...x, pin: undefined, city: undefined, state: hit.state ? undefined : x.state }));
      setLookup('found');
      document.getElementById('co-line1')?.focus({ preventScroll: true });
    } catch {
      if (lookupAbort.current === ac) setLookup('manual'); // offline or slow: the shopper types city and state
    } finally {
      clearTimeout(timer);
    }
  };

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    let v = e.target.value;
    if (k === 'mobile') v = v.replace(/\D/g, '').replace(/^(91|0)(?=\d{10})/, '').slice(0, 10);
    if (k === 'pin') {
      v = v.replace(/\D/g, '').slice(0, 6);
      if (v.length === 6 && /^[1-9]/.test(v) && v !== form.pin) findPin(v);
      if (v.length < 6) { lookupAbort.current?.abort(); setLookup('idle'); }
    }
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const place = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    const first = ORDER.find((k) => errs[k]);
    if (first) {
      if ((first === 'city' || first === 'state') && lookup !== 'found') setLookup('manual');
      requestAnimationFrame(() => document.getElementById('co-' + first)?.focus());
      return;
    }
    setPlacing(true);
    // TEST MODE: no payment is taken. A live build would create a Razorpay order on the server here.
    const id = newOrderId();
    orders.save({ id, createdAt: new Date().toISOString(), items, payment: pay, total, pieces: t.pieces, name: form.name.trim(), city: form.city.trim(), state: form.state, pin: form.pin, test: true });
    cart.clear();
    router.push(`/order/${id}`);
  };

  if (!ready) return <div className="wrap" style={{ minHeight: '60vh' }} />;
  if (!items.length) {
    return (
      <div className="wrap co-empty">
        <h1 className="page-top" style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 'clamp(40px,6vw,72px)', letterSpacing: '-0.045em' }}>Your bag is empty</h1>
        <Link className="btn btn-lime" href="/shop">Shop Drop 01</Link>
      </div>
    );
  }

  const err = (k: keyof Form) => errors[k] && <p className="hint-err" id={`co-${k}-err`} role="alert">{errors[k]}</p>;
  const aria = (k: keyof Form) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `co-${k}-err` : undefined });
  const showPlace = lookup === 'found' || lookup === 'manual' || !!form.city || !!errors.city || !!errors.state;

  return (
    <>
      {!PAYMENTS_LIVE && <p className="test-strip">Test mode · no real payment will be taken · nothing will ship</p>}
      <div className="wrap">
        <div className="page-top co-top">
          <h1>Checkout</h1>
          <p className="lead">{t.pieces} {t.pieces === 1 ? 'piece' : 'pieces'} · free shipping across India · no account needed</p>
        </div>
        <form className="checkout" onSubmit={place} noValidate>
          <div className="co-form">
            <fieldset className="co-block">
              <h2><b>1</b>Where should it go?</h2>
              <div className="co-grid">
                <div className="co-field full">
                  <label htmlFor="co-pin">PIN code</label>
                  <div className="pin-wrap">
                    <input id="co-pin" className="input" inputMode="numeric" autoComplete="postal-code" placeholder="6 digits, e.g. 560001" value={form.pin} onChange={set('pin')} {...aria('pin')} />
                    {lookup === 'loading' && <span className="pin-status">Finding…</span>}
                    {lookup === 'found' && <span className="pin-status ok">✓ Found</span>}
                  </div>
                  {err('pin')}
                  {lookup === 'manual' && !errors.pin && <p className="co-hint">Couldn’t look that up right now. Please fill in your city and state.</p>}
                </div>

                {showPlace && (
                  <>
                    <div className="co-field half">
                      <label htmlFor="co-city">City or town</label>
                      <input id="co-city" className="input" autoComplete="address-level2" value={form.city} onChange={set('city')} {...aria('city')} />
                      {err('city')}
                    </div>
                    <div className="co-field half">
                      <label htmlFor="co-state">State</label>
                      <select id="co-state" className="select" value={form.state} onChange={set('state')} autoComplete="address-level1" {...aria('state')}>
                        <option value="">Choose…</option>
                        {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                      {err('state')}
                    </div>
                  </>
                )}

                <div className="co-field full">
                  <label htmlFor="co-line1">House, street and area</label>
                  <input id="co-line1" className="input" autoComplete="street-address" placeholder="Flat 4B, 12 MG Road, Indiranagar" value={form.line1} onChange={set('line1')} {...aria('line1')} />
                  {err('line1')}
                </div>
                <div className="co-field">
                  <label htmlFor="co-name">Full name</label>
                  <input id="co-name" className="input" autoComplete="name" value={form.name} onChange={set('name')} {...aria('name')} />
                  {err('name')}
                </div>
                <div className="co-field">
                  <label htmlFor="co-mobile">Mobile number <small>for delivery updates</small></label>
                  <div className="with-prefix"><span>+91</span>
                    <input id="co-mobile" className="input" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="98765 43210" value={form.mobile} onChange={set('mobile')} {...aria('mobile')} />
                  </div>
                  {err('mobile')}
                </div>
              </div>
            </fieldset>

            <fieldset className="co-block">
              <h2><b>2</b>How do you want to pay?</h2>
              <div role="radiogroup" aria-label="Payment method" className="pay-list">
                <button type="button" role="radio" className="pay-opt" aria-checked={pay === 'online'} onClick={() => setPay('online')}>
                  <span className="dot" /><span><b>UPI or pay online</b><small>Any UPI app, cards, netbanking · lowest price</small></span><span className="amt">{inr(t.online)}</span>
                </button>
                <button type="button" role="radio" className="pay-opt" aria-checked={pay === 'cod'} onClick={() => setPay('cod')}>
                  <span className="dot" /><span><b>Cash on delivery</b><small>₹{PRICES.codExtraPerPiece} more per piece</small></span><span className="amt">{inr(t.cod)}</span>
                </button>
              </div>
              {pay === 'cod' && <p className="co-note">Paying online instead saves you {inr(t.cod - t.online)}.</p>}
            </fieldset>
          </div>

          <aside className="co-summary" aria-label="Order summary">
            <h2>Your order</h2>
            <ul className="co-lines">
              {items.map((it) => {
                const d = designBySlug(it.slug)!;
                return (
                  <li key={itemKey(it)}>
                    <span className="mini" style={{ ['--c' as string]: d.tint }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={it.option === 'keychain' ? d.kcImg! : d.caseImg} alt="" />
                    </span>
                    <span>{d.name} × {it.qty}<small>{OPTION_LABEL[it.option]}{it.phone ? ` · ${it.phone}` : ''}</small></span>
                    <span className="p">{inr(priceOf(it.option) * it.qty)}</span>
                  </li>
                );
              })}
            </ul>
            <div className="sum-row muted"><span>Shipping</span><span>Free</span></div>
            {pay === 'cod' && <div className="sum-row muted"><span>Cash on delivery ({t.pieces} × ₹{PRICES.codExtraPerPiece})</span><span>{inr(t.cod - t.online)}</span></div>}
            {t.setSavings > 0 && <p className="co-saving">Matched sets save you {inr(t.setSavings)} on this order.</p>}
            <div className="co-total"><span>Total</span><b>{inr(total)}</b></div>
            <button className="btn btn-lime co-place" type="submit" disabled={placing}>{PAYMENTS_LIVE ? `Pay ${inr(total)}` : `Place test order · ${inr(total)}`}</button>
            {!PAYMENTS_LIVE && <p className="co-note">Test mode: this saves a pretend order in your browser only. No money moves and nothing is printed or shipped.</p>}
          </aside>
        </form>
      </div>
    </>
  );
}
