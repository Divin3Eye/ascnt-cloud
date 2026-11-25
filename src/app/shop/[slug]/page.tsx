import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { DESIGNS, EARBUD, designBySlug, inr, PRICES, productHref } from '@/lib/catalog';
import ProductView from '@/components/ProductView';
import ForPhone from '@/components/ForPhone';

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://ascnt.in';

export function generateStaticParams() {
  return [...DESIGNS.map((d) => ({ slug: d.slug })), { slug: EARBUD.slug }];
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (slug === EARBUD.slug) return { title: EARBUD.name, description: EARBUD.blurb };
  const d = designBySlug(slug);
  if (!d) return {};
  return {
    title: `${d.name} glass case${d.kcImg ? ', keychain and set' : ''}`,
    description: `${d.blurb} ${d.series}. Glass case ${inr(PRICES.case)}${d.kcImg ? `, keychain ${inr(PRICES.keychain)}, matched set ${inr(PRICES.set)}` : ''}. Printed to order in India, free shipping.`,
    openGraph: { images: [{ url: d.caseImg }] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === EARBUD.slug) return <EarbudPage />;
  const d = designBySlug(slug);
  if (!d) notFound();
  const more = DESIGNS.filter((x) => x.series === d.series && x.slug !== d.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${d.name} glass phone case`,
    description: d.blurb,
    image: [SITE + d.caseImg],
    brand: { '@type': 'Brand', name: 'ASCNT' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: PRICES.case,
      availability: 'https://schema.org/InStock',
      url: `${SITE}/shop/${d.slug}`,
      shippingDetails: { '@type': 'OfferShippingDetails', shippingRate: { '@type': 'MonetaryAmount', value: 0, currency: 'INR' }, shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'IN' } },
    },
  };

  return (
    <div className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/shop">Drop 01</Link><span>/</span><Link href={`/shop?series=${encodeURIComponent(d.series)}`}>{d.series}</Link><span>/</span><span>{d.name}</span>
      </nav>
      <Suspense>
        <ProductView slug={d.slug} />
      </Suspense>

      {more.length > 0 && (
        <section className="more">
          <h2>More from {d.series}</h2>
          <div className="grid">
            {more.map((m) => (
              <Link key={m.slug} href={productHref(m.slug)} className="card">
                <div className="card-art" style={{ ['--c' as string]: m.tint }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.caseImg} loading="lazy" alt={`${m.name} case, render`} />
                  {m.kcImg && <span className="card-tag lime">Set available</span>}
                </div>
                <div className="card-body">
                  <div><p className="card-name">{m.name}</p><p className="card-sub">Glass case<ForPhone /></p></div>
                  <p className="card-price">{inr(PRICES.case)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}

function EarbudPage() {
  return (
    <div className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb" style={{ paddingTop: 28 }}>
        <Link href="/shop">Drop 01</Link><span>/</span><span>{EARBUD.name}</span>
      </nav>
      <div className="pdp">
        <div className="viewer" style={{ ['--c' as string]: EARBUD.tint }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={EARBUD.img} loading="lazy" alt={`${EARBUD.name}, render`} style={{ width: '58%', height: 'auto' }} />
          <span className="viewer-note">Render · design not final</span>
        </div>
        <div className="buy">
          <div>
            <p className="eyebrow">Coming soon</p>
            <h1>{EARBUD.name}</h1>
            <p className="by">The next piece of the set</p>
          </div>
          <p className="blurb">{EARBUD.blurb}</p>
          <div className="price-block"><span className="now">{inr(EARBUD.price)}</span><span className="cod">planned price online · {inr(EARBUD.price + PRICES.codExtraPerPiece)} on delivery</span></div>
          <div className="promises">
            <p>Not on sale yet, so it can’t be added to your bag.</p>
            <p>When it lands, it’ll be announced on the drop list first.</p>
          </div>
          <Link className="btn btn-lime" href="/#join" style={{ alignSelf: 'flex-start' }}>Join the drop list</Link>
        </div>
      </div>
    </div>
  );
}
