import './globals.css';
import { Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

const inter = Inter({ subsets: ['latin'] });

// تنظیمات متادیتا در سمت سرور
// تنظیمات متادیتا در سمت سرور
export const metadata = {
  metadataBase: new URL('https://www.safipay.net'),
  title: {
    default: 'SafiPay — Global Digital Banking & European Financial Systems',
    template: '%s | SafiPay'
  },
  description: 'SafiPay is a premier international digital banking ecosystem providing European IBAN accounts, borderless virtual Visa cards, instant SEPA transfers, and global eSIM connectivity.',
  keywords: [
    'SafiPay', 'صافی پی', 'صفی‌پی', 'صافي پي', 'صافي بي', 'СафиПей', 'Safi Pay',
    'SafiPay Neobank', 'SafiPay App', 'net.safipay.app', 'Digital Banking',
    'European IBAN', 'Virtual Visa Card', 'SEPA Instant', 'Global FinTech',
    'Shaheen Safi', 'شاهین صافی', 'Border Free Banking', 'International Money Transfer',
    'eSIM Travel Data', 'Financial Inclusion', 'نئوبانک بین‌المللی'
  ],
  alternates: {
    canonical: 'https://www.safipay.net',
    languages: {
      'fa': 'https://www.safipay.net/fa',
      'en': 'https://www.safipay.net/en',
      'ps': 'https://www.safipay.net/ps',
      'ar': 'https://www.safipay.net/ar',
      'de': 'https://www.safipay.net/de',
      'fr': 'https://www.safipay.net/fr',
      'tr': 'https://www.safipay.net/tr',
      'ru': 'https://www.safipay.net/ru',
      'es': 'https://www.safipay.net/en',
      'x-default': 'https://www.safipay.net/en',
    },
  },
  authors: [{ name: 'Shaheen Safi', url: 'https://www.safipay.net/en/founder/shaheen-safi' }],
  creator: 'Shaheen Safi',
  publisher: 'SafiPay',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['fa_IR', 'ps_AF', 'ar_AE', 'de_DE', 'fr_FR', 'tr_TR', 'ru_RU'],
    url: 'https://www.safipay.net',
    siteName: 'SafiPay',
    title: 'SafiPay — Global Digital Banking Ecosystem',
    description: 'Premier international digital banking system worldwide. European IBANs, Virtual Visa Cards, and Boundless Financial Freedom.',
    images: [
      {
        url: 'https://www.safipay.net/banner1.png',
        width: 1200,
        height: 630,
        alt: 'SafiPay Global Digital Banking',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SafiPay — Global Digital Banking Ecosystem',
    description: 'Premier international digital banking system worldwide. European IBANs, Virtual Visa Cards, and Boundless Financial Freedom.',
    images: ['https://www.safipay.net/banner1.png'],
    creator: '@safi_sahib01',
  },
};

import { getEnterpriseKnowledgeGraph, getLocalizedFaqSchema } from '@/lib/seo';

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: any; 
}) {
  // استخراج پارامترها به صورت Async
  const resolvedParams = await params;
  const currentLang = resolvedParams?.locale || "en";

  const unifiedSchema = getEnterpriseKnowledgeGraph(currentLang);
  const faqSchema = getLocalizedFaqSchema(currentLang);

  return (
    <html lang={currentLang} suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="eC_86AguztStKds0JEwRTOwjHA7HeCY-FKprl9zXjRE" />
        <meta name="google-play-app" content="app-id=net.safipay.app" />
        <meta name="application-name" content="SafiPay" />
        <meta name="apple-mobile-web-app-title" content="SafiPay" />
        <meta name="theme-color" content="#020202" />
        
        {/* GEO & International Targeting */}
        <meta name="geo.region" content="GB;FR;DE;TR;AE;AF" />
        <meta name="geo.placename" content="London, Paris, Frankfurt, Istanbul, Dubai, Kabul" />
        <meta name="geo.position" content="51.5074;-0.1278" />
        <meta name="ICBM" content="51.5074, -0.1278" />
        <meta name="target" content="all" />
        <meta name="coverage" content="Worldwide" />
        <meta name="distribution" content="Global" />
        <meta name="rating" content="General" />

        <link rel="alternate" href="android-app://net.safipay.app/https/www.safipay.net" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(unifiedSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body 
        className={`${inter.className} antialiased bg-[#020202] text-white min-h-screen flex flex-col`}
        suppressHydrationWarning
      >
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}