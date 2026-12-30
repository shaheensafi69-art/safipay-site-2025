import type { Metadata } from 'next';
import { buildPageAlternates } from '@/lib/seo';

const title = 'فیصل سالم — د حقوقي چارو رئیس او حقوقي سلاکار | SafiPay';
const description = 'فیصل سالم · د حقوقي چارو رئیس او حقوقي سلاکار. SafiPay Legal Affairs. Contact: legal@safipay.net.';

export const metadata: Metadata = {
  title,
  description,
  alternates: buildPageAlternates('ps', 'founder/faisal-salem'),
  openGraph: {
    title,
    description,
    url: 'https://www.safipay.net/ps/founder/faisal-salem',
    siteName: 'SafiPay',
    type: 'profile',
    images: [{ url: 'https://www.safipay.net/faisal-salem.webp', width: 800, height: 1000, alt: 'فیصل سالم' }],
  },
};

export default function FaisalSalemLayout({ children }: { children: React.ReactNode }) {
  return children;
}
