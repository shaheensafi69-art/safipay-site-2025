import type { Metadata } from 'next';
import { buildPageAlternates } from '@/lib/seo';

const title = 'Faisal Salem — Leiter der Rechtsabteilung und Rechtsberater | SafiPay';
const description = 'Faisal Salem · Leiter der Rechtsabteilung und Rechtsberater. SafiPay Legal Affairs. Contact: legal@safipay.net.';

export const metadata: Metadata = {
  title,
  description,
  alternates: buildPageAlternates('de', 'founder/faisal-salem'),
  openGraph: {
    title,
    description,
    url: 'https://www.safipay.net/de/founder/faisal-salem',
    siteName: 'SafiPay',
    type: 'profile',
    images: [{ url: 'https://www.safipay.net/faisal-salem.webp', width: 800, height: 1000, alt: 'Faisal Salem' }],
  },
};

export default function FaisalSalemLayout({ children }: { children: React.ReactNode }) {
  return children;
}
