import type { Metadata } from 'next';
import { buildPageAlternates } from '@/lib/seo';

const title = 'Фейсал Салем — Руководитель юридического отдела и юридический консультант | SafiPay';
const description = 'Фейсал Салем · Руководитель юридического отдела и юридический консультант. SafiPay Legal Affairs. Contact: legal@safipay.net.';

export const metadata: Metadata = {
  title,
  description,
  alternates: buildPageAlternates('ru', 'founder/faisal-salem'),
  openGraph: {
    title,
    description,
    url: 'https://www.safipay.net/ru/founder/faisal-salem',
    siteName: 'SafiPay',
    type: 'profile',
    images: [{ url: 'https://www.safipay.net/faisal-salem.webp', width: 800, height: 1000, alt: 'Фейсал Салем' }],
  },
};

export default function FaisalSalemLayout({ children }: { children: React.ReactNode }) {
  return children;
}
