import type { Metadata } from 'next';
import Link from 'next/link';
import { DESIGNS, EARBUD, inr, isPhone, PRICES, productHref, SERIES, type Design, type Option } from '@/lib/catalog';
import PhoneNote from '@/components/PhoneNote';
import ForPhone from '@/components/ForPhone';

export const metadata: Metadata = {
  title: 'Shop Drop 01',
  description: 'Every ASCNT glass case, acrylic keychain and matched set in Drop 01. Original art, printed to order in India.',
};

type Type = 'all' | Option | 'earbud';
type Sort = 'featured' | 'low' | 'high';

interface Item { key: string; type: Exclude<Type, 'all'>; design?: Design; name: string; sub: string; href: string; price: number; was?: number; tint: string; series?: string }

const ALL_ITEMS: Item[] = [
  ...DESIGNS.filter((d) => d.kcImg).map<Item>((d) => ({ key: d.slug + '-set', type: 'set', design: d, name: d.name + ' Set', sub: 'Case + keychain', href: productHref(d.slug, 'set'), price: PRICES.set, was: PRICES.setCompareAt, tint: d.tint, series: d.series })),
  ...DESIGNS.map<Item>((d) => ({ key: d.slug + '-case', type: 'case', design: d, name: d.name, sub: 'Glass case', href: productHref(d.slug), price: PRICES.case, tint: d.tint, series: d.series })),
  ...DESIGNS.filter((d) => d.kcImg).map<Item>((d) => ({ key: d.slug + '-kc', type: 'keychain', design: d, name: d.name, sub: 'Keychain · fits any phone', href: productHref(d.slug, 'keychain'), price: PRICES.keychain, tint: d.tint, series: d.series })),
  { key: 'earbud', type: 'earbud', name: EARBUD.name, sub: 'Coming soon', href: `/shop/${EARBUD.slug}`, price: EARBUD.price, tint: EARBUD.tint },
];

const TYPES: [Type, string][] = [['all', 'All'], ['case', 'Cases'], ['set', 'Sets'], ['keychain', 'Keychains'], ['earbud', 'Earbud cases']];
const SORTS: [Sort, string][] = [['featured', 'Featured'], ['low', 'Price: low'], ['high', 'Price: high']];

export default async function ShopPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const type = (TYPES.some(([t]) => t === one(sp.type)) ? one(sp.type) : 'all') as Type;
  const series = SERIES.find((s) => s === one(sp.series)) ?? 'all';
  const sort = (SORTS.some(([s]) => s === one(sp.sort)) ? one(sp.sort) : 'featured') as Sort;
  const phone = isPhone(one(sp.phone)) ? one(sp.phone)! : null;

  const href = (patch: Partial<{ type: Type; series: string; sort: Sort }>) => {
    const q = new URLSearchParams();
    const next = { type, series, sort, ...patch };
    if (next.type !== 'all') q.set('type', next.type);
    if (next.series !== 'all') q.set('series', next.series);
    if (next.sort !== 'featured') q.set('sort', next.sort);
    if (phone) q.set('phone', phone);
    const s = q.toString();
    return s ? `/shop?${s}` : '/shop';
  };

  let items = ALL_ITEMS.filter((it) => (type === 'all' || it.type === type) && (series === 'all' || it.series === series));
  if (sort === 'low') items = [...items].sort((a, b) => a.price - b.price);
  if (sort === 'high') items = [...items].sort((a, b) => b.price - a.price);
  const countOf = (t: Type) => ALL_ITEMS.filter((it) => (t === 'all' || it.type === t) && (series === 'all' || it.series === series || it.type === 'earbud')).length;

  return (
    <div className="wrap">
      <div className="page-top">
        <p className="eyebrow">Drop 01 · {DESIGNS.length} designs</p>
        <h1>Drop 01</h1>
        <p className="lead">Glass cases, clear acrylic keychains and the matched sets that pair them. Every piece is original art, printed to order in India and shipped free.</p>
      </div>

      <div className="shop-bar">
        <nav className="tabs" aria-label="Product type">
          {TYPES.map(([t, label]) => (
            <Link key={t} href={href({ type: t })} aria-current={type === t ? 'page' : undefined} scroll={false}>{label} <small>{countOf(t)}</small></Link>
          ))}
        </nav>
        <div className="chips-row" aria-label="Series">
          {(['all', ...SERIES] as string[]).map((s) => (
            <Link key={s} className="fchip" href={href({ series: s })} aria-current={series === s ? 'true' : undefined} scroll={false}>{s === 'all' ? 'All series' : s}</Link>
          ))}
        </div>
        <div className="sort" aria-label="Sort">
          {SORTS.map(([s, label]) => (
            <Link key={s} className="fchip" href={href({ sort: s })} aria-current={sort === s ? 'true' : undefined} scroll={false}>{label}</Link>
          ))}
        </div>
      </div>

      <PhoneNote phone={phone} />

      {items.length ? (
        <div className="grid">
          {items.map((it, i) => <Card key={it.key} it={it} phone={phone} lazy={i > 3} />)}
        </div>
      ) : (
        <p className="empty-state">Nothing in this mix yet. <Link href="/shop">See everything</Link>.</p>
      )}
    </div>
  );
}

function Card({ it, phone, lazy }: { it: Item; phone: string | null; lazy: boolean }) {
  const loading = lazy ? 'lazy' : undefined;
  const d = it.design;
  const link = phone && it.type !== 'keychain' && it.type !== 'earbud' ? `${it.href}${it.href.includes('?') ? '&' : '?'}phone=${encodeURIComponent(phone)}` : it.href;
  return (
    <Link href={link} className="card">
      <div className={`card-art${it.type === 'set' ? ' is-set' : ''}`} style={{ ['--c' as string]: it.tint }}>
        {/* eslint-disable @next/next/no-img-element */}
        {it.type === 'earbud' && <img src={EARBUD.img} loading={loading} alt={`${it.name}, render`} style={{ height: 'auto', width: '62%' }} />}
        {it.type === 'keychain' && d && <img className="kc-only" src={d.kcImg!} loading={loading} alt={`${d.name} keychain, render`} />}
        {(it.type === 'case' || it.type === 'set') && d && <img src={d.caseImg} loading={loading} alt={`${d.name} case, render`} />}
        {it.type === 'set' && d && <img className="kc-over" src={d.kcImg!} loading={loading} alt="" />}
        {/* eslint-enable @next/next/no-img-element */}
        {it.type === 'set' && <span className="card-tag lime">Save ₹49</span>}
        {it.type === 'earbud' && <span className="card-tag">Soon</span>}
      </div>
      <div className="card-body">
        <div>
          <p className="card-name">{it.name}</p>
          <p className="card-sub">{it.sub}{(it.type === 'case' || it.type === 'set') && <ForPhone />}</p>
        </div>
        <p className="card-price">{inr(it.price)}{it.was && <s>{inr(it.was)}</s>}</p>
      </div>
    </Link>
  );
}
