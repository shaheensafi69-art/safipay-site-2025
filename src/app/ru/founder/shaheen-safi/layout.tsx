import type { Metadata } from 'next';
import { buildPageAlternates } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Шахин Сафи — Основатель и главный архитектор | SafiPay',
  description: 'Официальный биографический и исполнительный профиль Шахина Сафи, основателя и визионера SafiPay. Контакт: shaheen@safipay.net.',
  keywords: ['Шахин Сафи', 'Shaheen Safi', 'Основатель SafiPay', 'Стамбульский технический университет', 'ITU', 'CFTe', 'shaheen@safipay.net'],
  alternates: buildPageAlternates('ru', 'founder/shaheen-safi'),
  openGraph: {
    title: 'Шахин Сафи — Основатель и главный архитектор | SafiPay',
    description: 'Официальный биографический и исполнительный профиль Шахина Сафи, основателя и визионера SafiPay.',
    url: 'https://www.safipay.net/ru/founder/shaheen-safi',
    siteName: 'SafiPay',
    type: 'profile',
    images: [{ url: 'https://www.safipay.net/shaheen.jpeg', width: 800, height: 800, alt: 'Шахин Сафи' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Шахин Сафи — Основатель и главный архитектор | SafiPay',
    description: 'Официальный профиль основателя платформы SafiPay Шахина Сафи.',
    images: ['https://www.safipay.net/shaheen.jpeg'],
    creator: '@safi_sahib01',
  },
};

export default function ShaheenSafiRuLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd type="person" locale="ru" />
      {children}
    </>
  );
}
