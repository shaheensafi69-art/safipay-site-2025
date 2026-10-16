import type { Metadata } from 'next';
import { buildPageAlternates } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Şahin Safi — Kurucu & Baş Vizyoner Mimar | SafiPay',
  description: 'SafiPay kurucusu ve mimarı Şahin Safi\'nin resmi biyografik ve yönetici profili. İletişim: shaheen@safipay.net.',
  keywords: ['Şahin Safi', 'Shaheen Safi', 'SafiPay Kurucusu', 'İstanbul Teknik Üniversitesi', 'İTÜ', 'CFTe', 'shaheen@safipay.net'],
  alternates: buildPageAlternates('tr', 'founder/shaheen-safi'),
  openGraph: {
    title: 'Şahin Safi — Kurucu & Baş Vizyoner Mimar | SafiPay',
    description: 'SafiPay kurucusu ve mimarı Şahin Safi\'nin resmi biyografik ve yönetici profili.',
    url: 'https://www.safipay.net/tr/founder/shaheen-safi',
    siteName: 'SafiPay',
    type: 'profile',
    images: [{ url: 'https://www.safipay.net/shaheen.jpeg', width: 800, height: 800, alt: 'Şahin Safi' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Şahin Safi — Kurucu & Baş Vizyoner Mimar | SafiPay',
    description: 'SafiPay kurucusu Şahin Safi\'nin resmi yönetici profili.',
    images: ['https://www.safipay.net/shaheen.jpeg'],
    creator: '@safi_sahib01',
  },
};

export default function ShaheenSafiTrLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd type="person" locale="tr" />
      {children}
    </>
  );
}
