import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import PhoneSheet from '@/components/PhoneSheet';
import Toast from '@/components/Toast';
import ScrollTop from '@/components/ScrollTop';
import './globals.css';
import './store.css';

const display = Plus_Jakarta_Sans({ subsets: ['latin', 'latin-ext'], weight: ['500', '600', '700', '800'], variable: '--font-display', display: 'swap' });
const body = Geist({ subsets: ['latin', 'latin-ext'], variable: '--font-body', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-mono', display: 'swap' });

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://ascnt.in';
const isProd = process.env.VERCEL_ENV === 'production';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'ASCNT · The finishing touch', template: '%s · ASCNT' },
  description: 'Glass phone cases, acrylic keychains and matched sets. Original art, printed to order in India.',
  applicationName: 'ASCNT',
  openGraph: {
    type: 'website',
    siteName: 'ASCNT',
    title: 'ASCNT · The finishing touch',
    description: 'Glass phone cases, acrylic keychains and matched sets. Original art, printed to order in India.',
    locale: 'en_IN',
  },
  // previews and test deploys stay out of search results
  robots: isProd ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: '#F3F2EC',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-theme="light" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to main content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CartDrawer />
        <PhoneSheet />
        <Toast />
        <ScrollTop />
      </body>
    </html>
  );
}
