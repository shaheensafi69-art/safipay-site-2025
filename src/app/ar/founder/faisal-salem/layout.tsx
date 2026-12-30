import type { Metadata } from 'next';
import { buildPageAlternates } from '@/lib/seo';

const title = 'فيصل سالم — رئيس الشؤون القانونية والمستشار القانوني | SafiPay';
const description = 'فيصل سالم · رئيس الشؤون القانونية والمستشار القانوني. SafiPay Legal Affairs. Contact: legal@safipay.net.';

export const metadata: Metadata = {
  title,
  description,
  alternates: buildPageAlternates('ar', 'founder/faisal-salem'),
  openGraph: {
    title,
    description,
    url: 'https://www.safipay.net/ar/founder/faisal-salem',
    siteName: 'SafiPay',
    type: 'profile',
    images: [{ url: 'https://www.safipay.net/faisal-salem.webp', width: 800, height: 1000, alt: 'فيصل سالم' }],
  },
};

export default function FaisalSalemLayout({ children }: { children: React.ReactNode }) {
  return children;
}
