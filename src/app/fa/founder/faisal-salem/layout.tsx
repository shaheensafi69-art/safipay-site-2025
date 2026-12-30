import type { Metadata } from 'next';
import { buildPageAlternates } from '@/lib/seo';

const title = 'فیصل سالم — رئیس امور حقوقی و مشاور حقوقی | SafiPay';
const description = 'فیصل سالم · رئیس امور حقوقی و مشاور حقوقی. SafiPay Legal Affairs. Contact: legal@safipay.net.';

export const metadata: Metadata = {
  title,
  description,
  alternates: buildPageAlternates('fa', 'founder/faisal-salem'),
  openGraph: {
    title,
    description,
    url: 'https://www.safipay.net/fa/founder/faisal-salem',
    siteName: 'SafiPay',
    type: 'profile',
    images: [{ url: 'https://www.safipay.net/faisal-salem.webp', width: 800, height: 1000, alt: 'فیصل سالم' }],
  },
};

export default function FaisalSalemLayout({ children }: { children: React.ReactNode }) {
  return children;
}
