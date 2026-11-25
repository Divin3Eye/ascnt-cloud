import type { MetadataRoute } from 'next';

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://ascnt.in';

export default function robots(): MetadataRoute.Robots {
  // only the real production deploy is open to search engines
  if (process.env.VERCEL_ENV !== 'production') {
    return { rules: { userAgent: '*', disallow: '/' } };
  }
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/checkout', '/order/'] },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
