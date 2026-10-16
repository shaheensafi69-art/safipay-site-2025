import type { Metadata } from 'next';
import { buildPageAlternates } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'شاهین صافي — د صافي پي بنسټ ایښودونکی او مخکښ معمار | SafiPay',
  description: 'د صافي پي د بنسټ ایښودونکي او مالي نوښتګر شاهین صافي رسمي بیوګرافي او اجرایوي پروفایل. اړیکه: shaheen@safipay.net.',
  keywords: ['شاهین صافي', 'Shaheen Safi', 'د صافي پي بنسټ ایښودونکی', 'د استانبول تخنیکي پوهنتون', 'CFTe', 'shaheen@safipay.net'],
  alternates: buildPageAlternates('ps', 'founder/shaheen-safi'),
  openGraph: {
    title: 'شاهین صافي — د صافي پي بنسټ ایښودونکی او مخکښ معمار',
    description: 'د صافي پي د بنسټ ایښودونکي او مالي نوښتګر شاهین صافي رسمي بیوګرافي او اجرایوي پروفایل.',
    url: 'https://www.safipay.net/ps/founder/shaheen-safi',
    siteName: 'SafiPay',
    type: 'profile',
    images: [{ url: 'https://www.safipay.net/shaheen.jpeg', width: 800, height: 800, alt: 'شاهین صافي' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'شاهین صافي — د صافي پي بنسټ ایښودونکی او مخکښ معمار',
    description: 'د صافي پي د بنسټ ایښودونکي شاهین صافي رسمي پروفایل.',
    images: ['https://www.safipay.net/shaheen.jpeg'],
    creator: '@safi_sahib01',
  },
};

export default function ShaheenSafiPsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd type="person" locale="ps" />
      {children}
    </>
  );
}
