'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { cart, itemKey, totals, useCart } from '@/lib/cart';
import { designBySlug, INDIAN_STATES, inr, OPTION_LABEL, PRICES, priceOf } from '@/lib/catalog';
import { newOrderId, orders } from '@/lib/orders';
import { PAYMENTS_LIVE } from '@/lib/payments';

type Pay = 'online' | 'cod';
interface Form { name: string; mobile: string; email: string; line1: string; line2: string; city: string; state: string; pin: string }
const EMPTY: Form = { name: '', mobile: '', email: '', line1: '', line2: '', city: '', state: '', pin: '' };

const validate = (f: Form) => {
  const e: Partial<Record<keyof Form, string>> = {};
  if (f.name.trim().length < 2) e.name = 'Enter the name for delivery.';
  if (!/^[6-9]\d{9}$/.test(f.mobile)) e.mobile = 'Enter a 10-digit Indian mobile number.';
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'That email doesn’t look right.';
  if (f.line1.trim().length < 4) e.line1 = 'Enter your house number and street.';
  if (f.city.trim().length < 2) e.city = 'Enter your city or town.';
  if (!INDIAN_STATES.includes(f.state)) e.state = 'Choose your state.';
  if (!/^[1-9]\d{5}$/.test(f.pin)) e.pin = 'Enter a 6-digit PIN code.';
  return e;
};

export default function CheckoutView() {
  const items = useCart();
  const router = useRouter();
  const [form, setForm] = useState<Form>(EMPTY);
  const [pay, setPay] = useState<Pay>('online');
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [placing, setPlacing] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const t = totals(items);
  const total = pay === 'online' ? t.online : t.cod;

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    let v = e.target.value;
    if (k === 'mobile') v = v.replace(/\D/g, '').replace(/^(91|0)(?=\d{10})/, '').slice(0, 10);
    if (k === 'pin') v = v.replace(/\D/g, '').slice(0, 6);
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const place = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) { document.getElementById('co-' + first)?.focus(); return; }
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

  const field = (k: keyof Form, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, extra?: React.ReactNode) => (
    <div className={`co-field${k === 'line1' || k === 'line2' ? ' full' : ''}`}>
      <label htmlFor={'co-' + k}>{label}{extra}</label>
      <input id={'co-' + k} className="input" value={form[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `co-${k}-err` : undefined} {...props} />
      {errors[k] && <p className="hint-err" id={`co-${k}-err`}>{errors[k]}</p>}
    </div>
  );

  return (
    <>
      {!PAYMENTS_LIVE && <p className="test-strip">Test mode · no real payment will be taken · nothing will ship</p>}
      <div className="wrap">
        <div className="page-top">
          <p className="eyebrow">Checkout · India only</p>
          <h1>Almost yours</h1>
        </div>
        <form className="checkout" onSubmit={place} noValidate>
          <div className="co-form">
            <fieldset className="co-block">
              <h2><b>1</b>Contact</h2>
              <div className="co-grid">
                <div className="co-field">
                  <label htmlFor="co-mobile">Mobile number</label>
                  <div className="with-prefix"><span>+91</span>
                    <input id="co-mobile" className="input" inputMode="numeric" autoComplete="tel-national" value={form.mobile} onChange={set('mobile')} aria-invalid={!!errors.mobile} placeholder="98765 43210" />
                  </div>
                  {errors.mobile && <p className="hint-err">{errors.mobile}</p>}
                </div>
                {field('email', 'Email ', { type: 'email', autoComplete: 'email', inputMode: 'email' }, <small>(optional, for your receipt)</small>)}
              </div>
            </fieldset>

            <fieldset className="co-block">
              <h2><b>2</b>Delivery address</h2>
              <div className="co-grid">
                <div className="co-field full">
                  <label htmlFor="co-name">Full name</label>
                  <input id="co-name" className="input" autoComplete="name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} />
                  {errors.name && <p className="hint-err">{errors.name}</p>}
                </div>
                {field('line1', 'House, building, street', { autoComplete: 'address-line1' })}
                {field('line2', 'Area, landmark ', { autoComplete: 'address-line2' }, <small>(optional)</small>)}
                {field('city', 'City or town', { autoComplete: 'address-level2' })}
                {field('pin', 'PIN code', { inputMode: 'numeric', autoComplete: 'postal-code', placeholder: '6 digits' })}
                <div className="co-field full">
                  <label htmlFor="co-state">State or union territory</label>
                  <select id="co-state" className="select" value={form.state} onChange={set('state')} aria-invalid={!!errors.state} autoComplete="address-level1">
                    <option value="">Choose…</option>
                    {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.state && <p className="hint-err">{errors.state}</p>}
                </div>
              </div>
            </fieldset>

            <fieldset className="co-block">
              <h2><b>3</b>Payment</h2>
              <div role="radiogroup" aria-label="Payment method" style={{ display: 'grid', gap: 10 }}>
                <button type="button" role="radio" className="pay-opt" aria-checked={pay === 'online'} onClick={() => setPay('online')}>
                  <span className="dot" /><span><b>Pay online</b><small>UPI · cards · netbanking via Razorpay</small></span><span className="amt">{inr(t.online)}</span>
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
