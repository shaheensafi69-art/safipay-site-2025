import type { Metadata } from 'next';
import { buildPageAlternates } from '@/lib/seo';

const title = 'Faisal Salem — Hukuk İşleri Direktörü ve Hukuk Danışmanı | SafiPay';
const description = 'Faisal Salem · Hukuk İşleri Direktörü ve Hukuk Danışmanı. SafiPay Legal Affairs. Contact: legal@safipay.net.';

export const metadata: Metadata = {
  title,
  description,
  alternates: buildPageAlternates('tr', 'founder/faisal-salem'),
  openGraph: {
    title,
    description,
    url: 'https://www.safipay.net/tr/founder/faisal-salem',
    siteName: 'SafiPay',
    type: 'profile',
    images: [{ url: 'https://www.safipay.net/faisal-salem.webp', width: 800, height: 1000, alt: 'Faisal Salem' }],
  },
};

export default function FaisalSalemLayout({ children }: { children: React.ReactNode }) {
  return children;
}
