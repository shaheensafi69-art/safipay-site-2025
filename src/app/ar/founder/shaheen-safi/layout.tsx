import type { Metadata } from 'next';
import { buildPageAlternates } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'شاهين صافي — المؤسس والمهندس الرئيسي لمنظومة SafiPay المصرفية',
  description: 'الملف التعريفي والمهني الرسمي لشاهين صافي، المؤسس والمدير التنفيذي لمنظومة SafiPay الرقمية. تواصل: shaheen@safipay.net.',
  keywords: ['شاهين صافي', 'Shaheen Safi', 'مؤسس صفي باي', 'جامعة إسطنبول التقنية', 'CFTe', 'shaheen@safipay.net'],
  alternates: buildPageAlternates('ar', 'founder/shaheen-safi'),
  openGraph: {
    title: 'شاهين صافي — المؤسس والمهندس الرئيسي لمنظومة SafiPay',
    description: 'الملف التعريفي والمهني الرسمي لشاهين صافي، المؤسس والمدير التنفيذي لمنظومة SafiPay الرقمية.',
    url: 'https://www.safipay.net/ar/founder/shaheen-safi',
    siteName: 'SafiPay',
    type: 'profile',
    images: [{ url: 'https://www.safipay.net/shaheen.jpeg', width: 800, height: 800, alt: 'شاهين صافي' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'شاهين صافي — المؤسس والمهندس الرئيسي لمنظومة SafiPay',
    description: 'الملف التعريفي الرسمي لشاهين صافي مؤسس منظومة SafiPay.',
    images: ['https://www.safipay.net/shaheen.jpeg'],
    creator: '@safi_sahib01',
  },
};

export default function ShaheenSafiArLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd type="person" locale="ar" />
      {children}
    </>
  );
}
