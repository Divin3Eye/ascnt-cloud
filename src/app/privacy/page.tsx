import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Privacy', description: 'How ASCNT handles your information.' };

export default function PrivacyPage() {
  return (
    <div className="wrap">
      <div className="page-top">
        <p className="eyebrow">Legal</p>
        <h1>Privacy</h1>
      </div>
      <div className="prose">
        <p className="draft">Draft: this is a plain-language starting point, not legal advice. Have it reviewed before taking real orders.</p>
        <h2>What we collect</h2>
        <p>To deliver an order we need your name, mobile number, delivery address and, if you choose, an email for your receipt. We also keep what you ordered.</p>
        <h2>What we use it for</h2>
        <p>Printing and delivering your order, contacting you about it, and handling replacements. We don’t sell your information.</p>
        <h2>Who we share it with</h2>
        <p>Only the people needed to complete your order: the payment provider (for online payments), the print partner and the courier.</p>
        <h2>On this website</h2>
        <p>Your bag and your chosen phone model are saved in your own browser so they’re still there when you come back.</p>
        <h2>Questions</h2>
        <p>Email <a href="mailto:hello@ascnt.in">hello@ascnt.in</a>.</p>
      </div>
    </div>
  );
}
