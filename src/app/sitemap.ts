import type { MetadataRoute } from 'next';
import { DESIGNS, EARBUD } from '@/lib/catalog';

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://ascnt.in';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/shop', '/about', '/faq', '/shipping-returns', '/contact', '/privacy', '/terms'];
  return [
    ...pages.map((p) => ({ url: SITE + p, changeFrequency: 'weekly' as const, priority: p === '' ? 1 : 0.6 })),
    ...DESIGNS.map((d) => ({ url: `${SITE}/shop/${d.slug}`, changeFrequency: 'weekly' as const, priority: 0.8 })),
    { url: `${SITE}/shop/${EARBUD.slug}`, changeFrequency: 'monthly' as const, priority: 0.4 },
  ];
}
