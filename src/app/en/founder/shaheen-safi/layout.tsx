import type { Metadata } from 'next';
import { buildPageAlternates } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Shaheen Safi — Founder & Chief Visionary Architect | SafiPay',
  description: 'Official biographical and executive profile of Shaheen Safi, Founder and Visionary Leader of SafiPay. Contact: shaheen@safipay.net.',
  keywords: ['Shaheen Safi', 'Founder SafiPay', 'FinTech Visionary', 'Computer Specialist', 'Istanbul Technical University', 'CFTe', 'shaheen@safipay.net'],
  alternates: buildPageAlternates('en', 'founder/shaheen-safi'),
  openGraph: {
    title: 'Shaheen Safi — Founder & Chief Visionary Architect | SafiPay',
    description: 'Official biographical and executive profile of Shaheen Safi, Founder and Visionary Leader of SafiPay. Contact: shaheen@safipay.net.',
    url: 'https://www.safipay.net/en/founder/shaheen-safi',
    siteName: 'SafiPay',
    type: 'profile',
    images: [
      {
        url: 'https://www.safipay.net/shaheen.jpeg',
        width: 800,
        height: 800,
        alt: 'Shaheen Safi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shaheen Safi — Founder & Chief Visionary Architect | SafiPay',
    description: 'Official biographical and executive profile of Shaheen Safi, Founder and Visionary Leader of SafiPay.',
    images: ['https://www.safipay.net/shaheen.jpeg'],
    creator: '@safi_sahib01',
  },
};

export default function ShaheenSafiLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd type="person" locale="en" />
      {children}
    </>
  );
}
