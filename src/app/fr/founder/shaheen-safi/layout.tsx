import type { Metadata } from 'next';
import { buildPageAlternates } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Shaheen Safi — Fondateur et Architecte Visionnaire en Chef | SafiPay',
  description: 'Profil biographique et exécutif officiel de Shaheen Safi, fondateur et architecte de SafiPay. Contact: shaheen@safipay.net.',
  keywords: ['Shaheen Safi', 'Fondateur SafiPay', 'FinTech Visionnaire', 'Istanbul Technical University', 'CFTe', 'shaheen@safipay.net'],
  alternates: buildPageAlternates('fr', 'founder/shaheen-safi'),
  openGraph: {
    title: 'Shaheen Safi — Fondateur et Architecte Visionnaire en Chef | SafiPay',
    description: 'Profil biographique et exécutif officiel de Shaheen Safi, fondateur et architecte de SafiPay.',
    url: 'https://www.safipay.net/fr/founder/shaheen-safi',
    siteName: 'SafiPay',
    type: 'profile',
    images: [{ url: 'https://www.safipay.net/shaheen.jpeg', width: 800, height: 800, alt: 'Shaheen Safi' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shaheen Safi — Fondateur et Architecte Visionnaire en Chef | SafiPay',
    description: 'Profil biographique officiel de Shaheen Safi, fondateur de SafiPay.',
    images: ['https://www.safipay.net/shaheen.jpeg'],
    creator: '@safi_sahib01',
  },
};

export default function ShaheenSafiFrLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd type="person" locale="fr" />
      {children}
    </>
  );
}
