import type { Metadata } from 'next';
import { FAQ } from '@/lib/faq';

export const metadata: Metadata = { title: 'Questions', description: 'Matched sets, phone models, cash on delivery, shipping and replacements at ASCNT.' };

export default function FaqPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <div className="wrap">
      <div className="page-top">
        <p className="eyebrow">Help</p>
        <h1>Questions, answered plainly</h1>
      </div>
      <div className="faq-page">
        {FAQ.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
