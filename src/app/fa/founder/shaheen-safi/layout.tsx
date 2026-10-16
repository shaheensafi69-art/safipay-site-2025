import type { Metadata } from 'next';
import { buildPageAlternates } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'شاهین صافی — بنیان‌گذار و معمار ارشد اکوسیستم مالی SafiPay',
  description: 'پروفایل بیوگرافی و اجرایی شاهین صافی، بنیان‌گذار و معمار اصلی نئوبانک بین‌المللی SafiPay. ارتباط مستقیم: shaheen@safipay.net.',
  keywords: ['شاهین صافی', 'بنیان گذار سافی پی', 'Shaheen Safi', 'دانشگاه فنی استانبول', 'IFTA', 'CFTe', 'مدیر صفی پی', 'shaheen@safipay.net'],
  alternates: buildPageAlternates('fa', 'founder/shaheen-safi'),
  openGraph: {
    title: 'شاهین صافی — بنیان‌گذار و معمار ارشد اکوسیستم مالی SafiPay',
    description: 'پروفایل بیوگرافی و اجرایی شاهین صافی، بنیان‌گذار و معمار اصلی نئوبانک بین‌المللی SafiPay. ارتباط مستقیم: shaheen@safipay.net.',
    url: 'https://www.safipay.net/fa/founder/shaheen-safi',
    siteName: 'SafiPay',
    type: 'profile',
    images: [
      {
        url: 'https://www.safipay.net/shaheen.jpeg',
        width: 800,
        height: 800,
        alt: 'شاهین صافی',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'شاهین صافی — بنیان‌گذار و معمار ارشد اکوسیستم مالی SafiPay',
    description: 'پروفایل رسمی شاهین صافی، بنیان‌گذار و معمار اصلی پلتفرم SafiPay.',
    images: ['https://www.safipay.net/shaheen.jpeg'],
    creator: '@safi_sahib01',
  },
};

export default function ShaheenSafiFaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd type="person" locale="fa" />
      {children}
    </>
  );
}
