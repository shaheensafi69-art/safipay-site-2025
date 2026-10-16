import type { Metadata } from 'next';
import { buildPageAlternates } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Shaheen Safi — Gründer & Chef-Visionär-Architekt | SafiPay',
  description: 'Offizielles Biografie- und Führungsprofil von Shaheen Safi, Gründer und Architekt von SafiPay. Kontakt: shaheen@safipay.net.',
  keywords: ['Shaheen Safi', 'Gründer SafiPay', 'FinTech Visionär', 'Istanbul Technical University', 'CFTe', 'shaheen@safipay.net'],
  alternates: buildPageAlternates('de', 'founder/shaheen-safi'),
  openGraph: {
    title: 'Shaheen Safi — Gründer & Chef-Visionär-Architekt | SafiPay',
    description: 'Offizielles Biografie- und Führungsprofil von Shaheen Safi, Gründer und Architekt von SafiPay.',
    url: 'https://www.safipay.net/de/founder/shaheen-safi',
    siteName: 'SafiPay',
    type: 'profile',
    images: [{ url: 'https://www.safipay.net/shaheen.jpeg', width: 800, height: 800, alt: 'Shaheen Safi' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shaheen Safi — Gründer & Chef-Visionär-Architekt | SafiPay',
    description: 'Offizielles Profil von Shaheen Safi, Gründer von SafiPay.',
    images: ['https://www.safipay.net/shaheen.jpeg'],
    creator: '@safi_sahib01',
  },
};

export default function ShaheenSafiDeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd type="person" locale="de" />
      {children}
    </>
  );
}
