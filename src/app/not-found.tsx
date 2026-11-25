import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="wrap nf">
      <p className="eyebrow" style={{ color: 'var(--lime-ink)' }}>404</p>
      <h1>Nothing here.</h1>
      <p style={{ color: 'var(--text-2)' }}>That page doesn’t exist, but Drop 01 does.</p>
      <Link className="btn btn-lime" href="/shop">Shop Drop 01</Link>
    </div>
  );
}
