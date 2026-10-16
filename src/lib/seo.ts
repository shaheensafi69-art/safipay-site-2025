/**
 * SafiPay Enterprise SEO, AEO, GEO & Knowledge Graph Engine
 * Standards-compliant implementation of JSON-LD linked data schemas,
 * dynamic hreflang alternate headers, and Knowledge Graph entity definitions.
 */

export const SUPPORTED_LOCALES = ['en', 'fa', 'ps', 'ar', 'de', 'fr', 'tr', 'ru'] as const;
export type SupportedLocale = typeof SUPPORTED_LOCALES[number];

export const BASE_URL = 'https://www.safipay.net';

/**
 * Generates dynamic bidirectional hreflang and canonical links for any page.
 */
export function buildPageAlternates(locale: SupportedLocale, slug: string = '') {
  const cleanSlug = slug.replace(/^\/+/, '');
  const pathPart = cleanSlug ? `/${cleanSlug}` : '';

  const languages: Record<string, string> = {
    'x-default': `${BASE_URL}/en${pathPart}`,
    'en': `${BASE_URL}/en${pathPart}`,
    'fa': `${BASE_URL}/fa${pathPart}`,
    'ps': `${BASE_URL}/ps${pathPart}`,
    'ar': `${BASE_URL}/ar${pathPart}`,
    'de': `${BASE_URL}/de${pathPart}`,
    'fr': `${BASE_URL}/fr${pathPart}`,
    'tr': `${BASE_URL}/tr${pathPart}`,
    'ru': `${BASE_URL}/ru${pathPart}`,
    'es': `${BASE_URL}/en${pathPart}`, // Fallback for Spanish crawlers to English canonical
  };

  return {
    canonical: `${BASE_URL}/${locale}${pathPart}`,
    languages,
  };
}

/**
 * Shaheen Safi Person Entity Schema (linked to Wikidata Q138427366)
 * Includes all verified social links, credentials, and institutional affiliations.
 */
export function getShaheenSafiPersonSchema(locale: string = 'en') {
  return {
    '@type': 'Person',
    '@id': `${BASE_URL}/#shaheen-safi`,
    'name': 'Shaheen Safi',
    'alternateName': [
      'شاهین صافی',
      'شاهين صافي',
      'Şahin Safi',
      'Шахин Сафи',
      'Safi Sahib'
    ],
    'jobTitle': 'Director, Founder & Chief Visionary Architect',
    'birthDate': '2003-04-02',
    'gender': 'Male',
    'nationality': 'Afghan',
    'image': {
      '@type': 'ImageObject',
      'url': `${BASE_URL}/shaheen.jpeg`,
      'caption': 'Shaheen Safi - Founder & Chief Visionary Architect of SafiPay'
    },
    'url': `${BASE_URL}/${locale}/founder/shaheen-safi`,
    'email': 'shaheen@safipay.net',
    'telephone': '+447476620282',
    'worksFor': {
      '@id': `${BASE_URL}/#organization`
    },
    'alumniOf': {
      '@type': 'EducationalOrganization',
      'name': 'Istanbul Technical University (ITU)',
      'sameAs': 'https://www.itu.edu.tr/'
    },
    'hasCredential': [
      {
        '@type': 'EducationalOccupationalCredential',
        'name': 'Certified Financial Technician (CFTe)',
        'credentialCategory': 'degree',
        'recognizedBy': {
          '@type': 'Organization',
          'name': 'International Federation of Technical Analysts (IFTA)',
          'sameAs': 'https://ifta.org'
        }
      }
    ],
    'knowsAbout': [
      'FinTech Architecture',
      'Digital Banking Infrastructure',
      'SEPA & SWIFT Payment Rails',
      'Virtual Visa Card Issuance',
      'Computer Science & Distributed Systems',
      'International Financial Regulation (AML/KYC)'
    ],
    'sameAs': [
      'https://www.wikidata.org/wiki/Q138427366',
      'https://www.ted.com/profiles/51476914',
      'https://medium.com/@shaheensafi09',
      'https://medium.com/@safipro011/the-vision-of-an-entrepreneur-who-is-shaheen-safi-7a2229cb4fbd',
      'https://www.linkedin.com/in/shaheen-safi-b73a30299',
      'https://www.instagram.com/top_g_official1',
      'https://www.facebook.com/share/1H1vuV1i9Z/',
      'https://x.com/safi_sahib01',
      'https://www.tiktok.com/@safi_sahib6',
      'https://wa.me/+19342032497'
    ]
  };
}

/**
 * Master Enterprise Knowledge Graph (@graph)
 * Connects Parent Holding, SafiPay, Founder, Key Executives, Mobile App, Ecosystem and Publications.
 */
export function getEnterpriseKnowledgeGraph(currentLang: string = 'en') {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      // 1. WebSite Definition
      {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        'url': BASE_URL,
        'name': 'SafiPay',
        'alternateName': ['صافی‌پی', 'صافی پی', 'صفی‌پی', 'صفی پی', 'صافي بي', 'СафиПей'],
        'description': 'Global Digital Banking Ecosystem providing European IBAN Accounts, Virtual Visa Cards, Instant SEPA Clearing, and Worldwide Connectivity.',
        'publisher': { '@id': `${BASE_URL}/#organization` },
        'inLanguage': ['en', 'fa', 'ps', 'ar', 'de', 'fr', 'tr', 'ru']
      },

      // 2. Parent Holding: Safi International Capital LTD
      {
        '@type': 'Corporation',
        '@id': 'https://safiinternationalcapitalltd.site/#corporation',
        'name': 'Safi International Capital LTD',
        'legalName': 'Safi International Capital LTD',
        'registrationNumber': '17063286',
        'identifier': '17063286',
        'url': 'https://safiinternationalcapitalltd.site',
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': '71-75 Shelton Street, Covent Garden',
          'addressLocality': 'London',
          'postalCode': 'WC2H 9JQ',
          'addressCountry': 'GB'
        },
        'founder': {
          '@id': `${BASE_URL}/#shaheen-safi`
        },
        'sameAs': [
          'https://www.wikidata.org/wiki/Q139502306',
          'https://safiinternationalcapitalltd.site'
        ]
      },

      // 3. SafiPay FinancialService & Organization
      {
        '@type': ['Organization', 'FinancialService'],
        '@id': `${BASE_URL}/#organization`,
        'name': 'SafiPay',
        'alternateName': ['صافی‌پی', 'صافی پی', 'صفی‌پی', 'صفی پی', 'صافي پي', 'صافي بي', 'СафиПей', 'Safi Pay'],
        'url': BASE_URL,
        'logo': {
          '@type': 'ImageObject',
          'url': `${BASE_URL}/logo.png`,
          'width': '512',
          'height': '512'
        },
        'image': `${BASE_URL}/banner1.png`,
        'parentOrganization': {
          '@id': 'https://safiinternationalcapitalltd.site/#corporation'
        },
        'founder': {
          '@id': `${BASE_URL}/#shaheen-safi`
        },
        'founders': [
          { '@id': `${BASE_URL}/#shaheen-safi` },
          { '@id': `${BASE_URL}/#sahel-salem` },
          { '@id': `${BASE_URL}/#mujtaba-rahmani` },
          { '@id': `${BASE_URL}/#shirin-gol-ahmadi` },
          { '@id': `${BASE_URL}/#mobin-hassani` }
        ],
        'serviceType': [
          'Digital Neobanking',
          'European Dedicated IBAN Accounts',
          'Borderless Virtual & Physical Visa Cards',
          'SEPA Instant Transfers',
          'SWIFT International Wire Clearing',
          'Global eSIM Roaming Technology'
        ],
        'areaServed': {
          '@type': 'AdministrativeArea',
          'name': 'Worldwide'
        },
        'currenciesAccepted': 'EUR, USD, GBP, PLN, SEK, NOK, RON, HUF, CZK, DKK',
        'paymentAccepted': 'SEPA Instant, Visa, Mastercard, Wire Transfer, Crypto',
        'email': 'contact@safipay.net',
        'telephone': '+447476620282',
        'contactPoint': [
          {
            '@type': 'ContactPoint',
            'contactType': 'Customer Support',
            'email': 'contact@safipay.net',
            'telephone': '+447476620282',
            'availableLanguage': ['English', 'Persian', 'Pashto', 'Arabic', 'Turkish', 'German', 'French', 'Russian']
          },
          {
            '@type': 'ContactPoint',
            'contactType': 'Compliance & Legal Inquiries',
            'email': 'compliance@safipay.net',
            'telephone': '+447476620282'
          },
          {
            '@type': 'ContactPoint',
            'contactType': 'General Information',
            'email': 'info@safipay.net',
            'telephone': '+447476620282'
          }
        ],
        'subOrganization': [
          {
            '@type': 'Organization',
            'name': 'Safi TopUp',
            'url': 'https://safitopup.site',
            'description': 'Global Telecom & Utilities recharge platform',
            'sameAs': 'https://www.wikidata.org/wiki/Q138820214'
          },
          {
            '@type': 'EducationalOrganization',
            'name': 'Safi Academy',
            'url': 'https://safiacademy.org',
            'description': 'Fintech & EdTech online learning management system',
            'sameAs': 'https://www.wikidata.org/wiki/Q140546286'
          },
          {
            '@type': 'Organization',
            'name': 'Safi AI',
            'url': 'https://www.safiai.site',
            'description': 'Proprietary AI Operations and analytics'
          },
          {
            '@type': 'Organization',
            'name': 'Zev',
            'url': 'https://www.zevapp.com',
            'description': 'Social media and interactive engagement ecosystem'
          },
          {
            '@type': 'Organization',
            'name': 'SafiPro',
            'url': 'https://safipro.site',
            'description': 'International e-commerce and brand development platform'
          }
        ],
        'sameAs': [
          'https://www.wikidata.org/wiki/Q138427346',
          'https://www.wikidata.org/wiki/Q141694711',
          'https://www.wikidata.org/wiki/Q139049281',
          'https://play.google.com/store/apps/details?id=net.safipay.app',
          'https://www.facebook.com/share/16XvE4V4fF/',
          'https://www.facebook.com/share/1FDnCCnwJ4/',
          'https://www.instagram.com/safipay_official',
          'https://www.instagram.com/safipay2022?igsh=ZW9tdHRidHI1d2gz',
          'https://www.linkedin.com/company/safipay',
          'https://x.com/safipay',
          'https://wa.me/+19342032497'
        ]
      },

      // 4. Shaheen Safi Person Node
      getShaheenSafiPersonSchema(currentLang),

      // 5. Sahel Salem Person Node
      {
        '@type': 'Person',
        '@id': `${BASE_URL}/#sahel-salem`,
        'name': 'Sahel Salem',
        'jobTitle': 'CEO & European Banking Relations',
        'description': 'Chief Executive Officer directing SafiPay European banking integration and regulatory relations.',
        'image': `${BASE_URL}/sahel.jpeg`,
        'email': 'sahelsalem@safipay.net',
        'worksFor': { '@id': `${BASE_URL}/#organization` },
        'url': `${BASE_URL}/${currentLang}/founder/sahel-salem`,
        'sameAs': [
          'https://www.instagram.com/s4_hel1?igsh=a3k3YW8zNHRxZXUx&utm_source=qr'
        ]
      },

      // 6. Mujtaba Rahmani Person Node
      {
        '@type': 'Person',
        '@id': `${BASE_URL}/#mujtaba-rahmani`,
        'name': 'Mujtaba Rahmani',
        'jobTitle': 'Co-Founder & Technical Operations Manager',
        'description': 'Head of Technical Security and Operations architecture at SafiPay.',
        'image': `${BASE_URL}/mujtaba.jpeg`,
        'email': 'mujtaba@safipay.net',
        'worksFor': { '@id': `${BASE_URL}/#organization` },
        'url': `${BASE_URL}/${currentLang}/founder/mujtaba-rahmani`,
        'sameAs': [
          'https://www.facebook.com/share/1DJJUX1TS2/',
          'https://www.instagram.com/bigshot_tradez',
          'https://www.tiktok.com/@chill_asf_fr',
          'https://wa.me/+93793035609'
        ]
      },

      // 7. Shirin Gol Ahmadi Person Node
      {
        '@type': 'Person',
        '@id': `${BASE_URL}/#shirin-gol-ahmadi`,
        'name': 'Shirin Gol Ahmadi',
        'jobTitle': 'All Ecosystem Manager',
        'description': 'Manager of cross-functional ecosystem coordination, growth, and user operations at SafiPay.',
        'image': `${BASE_URL}/shirin.jpeg`,
        'email': 'shirinahmadi@safipay.net',
        'worksFor': { '@id': `${BASE_URL}/#organization` },
        'url': `${BASE_URL}/${currentLang}/founder/shirin-gol-ahmadi`,
        'sameAs': [
          'https://www.linkedin.com/in/shirin-gol-ahmadi-842b40344?utm_source=share_via&utm_content=profile&utm_medium=member_android'
        ]
      },

      // 8. Mobin Hassani Person Node
      {
        '@type': 'Person',
        '@id': `${BASE_URL}/#mobin-hassani`,
        'name': 'Mobin Hassani',
        'jobTitle': 'Lead Developer & System Architect',
        'description': 'Lead software engineer and core system architect at SafiPay.',
        'image': `${BASE_URL}/mobin-hassani.jpg`,
        'email': 'mobin@safipay.net',
        'worksFor': { '@id': `${BASE_URL}/#organization` },
        'url': `${BASE_URL}/${currentLang}/founder/mobin-hassani`,
        'sameAs': [
          'https://github.com',
          'https://linkedin.com'
        ]
      },

      // 9. MobileApplication & SoftwareApplication Node (Google Play Store Pre-Registration)
      {
        '@type': ['MobileApplication', 'SoftwareApplication'],
        '@id': `${BASE_URL}/#app`,
        'name': 'SafiPay: Digital Neobank',
        'alternateName': ['SafiPay App', 'اپلیکیشن صافی‌پی', 'صافی پی', 'SafiPay Mobile Banking'],
        'operatingSystem': 'Android',
        'applicationCategory': 'FinanceApplication',
        'applicationSubCategory': 'Digital Banking & Payments',
        'installUrl': 'https://play.google.com/store/apps/details?id=net.safipay.app&hl=en_GB',
        'downloadUrl': 'https://play.google.com/store/apps/details?id=net.safipay.app&hl=en_GB',
        'url': 'https://play.google.com/store/apps/details?id=net.safipay.app&hl=en_GB',
        'publisher': { '@id': `${BASE_URL}/#organization` },
        'author': { '@id': `${BASE_URL}/#organization` },
        'offers': {
          '@type': 'Offer',
          'price': '0',
          'priceCurrency': 'USD',
          'availability': 'https://schema.org/PreOrder'
        },
        'description': 'Official SafiPay Android App. Open dedicated European IBAN accounts, issue instant virtual Visa cards, and execute SEPA transfers with zero borders. Live for Pre-Registration on Google Play.',
        'featureList': [
          'Dedicated European IBAN Accounts (EUR, GBP, USD)',
          'Instant Borderless Virtual Visa Cards',
          'SEPA Instant Transfers with Sub-Second Settlement',
          'Multi-Currency Balance Management (10 Currencies)',
          'Global eSIM Roaming Internet Packages',
          'Biometric 2FA & 3D-Secure Transaction Protection'
        ],
        'releaseNotes': 'Official Pre-Registration live on Google Play Store.'
      },

      // 10. ItemList of Core Regulatory & Educational Publications
      {
        '@type': 'ItemList',
        'name': 'SafiPay Official Editorial & Publications',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'url': `${BASE_URL}/en/blog/safipay-system-security` },
          { '@type': 'ListItem', 'position': 2, 'url': `${BASE_URL}/en/blog/visa-card-guide` },
          { '@type': 'ListItem', 'position': 3, 'url': `${BASE_URL}/en/blog/iban-account-benefits` },
          { '@type': 'ListItem', 'position': 4, 'url': `${BASE_URL}/en/blog/about-shaheen-safi` },
          { '@type': 'ListItem', 'position': 5, 'url': `${BASE_URL}/en/blog/esim-travel-technology` },
          { '@type': 'ListItem', 'position': 6, 'url': `${BASE_URL}/en/blog/future-of-banking` },
          { '@type': 'ListItem', 'position': 7, 'url': `${BASE_URL}/en/blog/what-is-safipay` },
          { '@type': 'ListItem', 'position': 8, 'url': `${BASE_URL}/en/blog/sepa-regulatory-framework` },
          { '@type': 'ListItem', 'position': 9, 'url': `${BASE_URL}/en/blog/fca-compliance-standards` },
          { '@type': 'ListItem', 'position': 10, 'url': `${BASE_URL}/en/blog/global-ecosystem-governance` },
          { '@type': 'ListItem', 'position': 11, 'url': `${BASE_URL}/en/blog/aml-fatf-regulatory-compliance` },
          { '@type': 'ListItem', 'position': 12, 'url': `${BASE_URL}/en/blog/psd3-open-banking-compliance` },
          { '@type': 'ListItem', 'position': 13, 'url': `${BASE_URL}/en/blog/institutional-compliance-vision` }
        ]
      }
    ]
  };
}

/**
 * High-authority localized FAQ Schema for Answer Engine Optimization (AEO).
 * Answers are structured in concise 40-60 word formats for Featured Snippets.
 */
export function getLocalizedFaqSchema(locale: string = 'en') {
  const isFa = locale === 'fa';
  const isPs = locale === 'ps';
  const isAr = locale === 'ar';

  if (isFa) {
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'صفی‌پی (SafiPay) چیست و چه خدماتی ارائه می‌دهد؟',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'صفی‌پی (SafiPay) یک پلتفرم بین‌المللی بانکداری دیجیتال و نئوبانک نوین است که به کاربران در سراسر دنیا امکان افتتاح حساب بانکی اروپایی اختصاصی با شناسه IBAN، صدور آنی ویزا کارت مجازی جهانی، نگهداری چندارزی و انتقال وجه آنی از طریق شبکه SEPA و SWIFT را با استانداردهای امنیتی بالا ارائه می‌دهد.'
          }
        },
        {
          '@type': 'Question',
          'name': 'بنیان‌گذار و معمار اصلی صفی‌پی کیست؟',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'شاهین صافی (Shaheen Safi)، مهندس کامپیوتر فارغ‌التحصیل دانشگاه فنی استانبول (ITU) و دارنده گواهینامه معتبر تحلیلگر مالی تکنیکال (CFTe) از فدراسیون جهانی IFTA، بنیان‌گذار، مدیر و معمار ارشد صفی‌پی است که این سیستم را ذیل هلدینگ رسمی Safi International Capital LTD توسعه داده است.'
          }
        },
        {
          '@type': 'Question',
          'name': 'چگونه می‌توان اپلیکیشن صفی‌پی را در گوگل پلی پیش‌ثبت‌نام کرد؟',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'اپلیکیشن رسمی صفی‌پی هم‌اکنون با شناسه بسته net.safipay.app در فروشگاه گوگل پلی در دسترس است. کاربران می‌توانند با جستجوی SafiPay یا مراجعه به صفحه رسمی اپلیکیشن اقدام به پیش‌ثبت‌نام (Pre-Register) نمایند تا بلافاصله پس از انتشار، به حساب بانکی و کارت‌های مجازی دسترسی یابند.'
          }
        },
        {
          '@type': 'Question',
          'name': 'چه ارزهایی در صفی‌پی پشتیبانی می‌شوند؟',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'صفی‌پی از ۱۰ ارز قدرتمند بین‌المللی شامل یورو (EUR)، دلار آمریکا (USD)، پوند بریتانیا (GBP)، زلوتی لهستان (PLN)، کرون سوئد (SEK)، کرون نروژ (NOK)، لئو رومانی (RON)، فورینت مجارستان (HUF)، کرون چک (CZK) و کرون دانمارک (DKK) پشتیبانی می‌نماید.'
          }
        },
        {
          '@type': 'Question',
          'name': 'آیا صفی‌پی از لحاظ قانونی و استانداردهای بانکی معتبر و ایمن است؟',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'بله؛ صفی‌پی تحت مالکیت شرکت ثبت‌شده بریتانیایی Safi International Capital LTD با شناسه ثبت ۱۷۰۶۳۲۸۶ در لندن فعالیت می‌کند و کلیه فرآیندهای مالی آن منطبق بر الزامات مبارزه با پولشویی (AML)، استانداردهای FATF، رمزنگاری پیشرفته AES-256 و پروتکل احراز هویت دوعاملی بیومتریک اجرا می‌شوند.'
          }
        }
      ]
    };
  }

  if (isPs) {
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'صافي پي (SafiPay) څه شی دی او کوم خدمتونه وړاندې کوي؟',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'صافي پي یو نړیوال ډیجیټل بانکداري سیسټم دی چې په ټوله نړۍ کې کاروونکو ته ځانګړی اروپایي IBAN بانکي حساب، د ویزا مجازي او فزیکي کارتونه، د SEPA او SWIFT له لارې د پیسو چټک لېږد او څو ارزي حسابونه وړاندې کوي.'
          }
        },
        {
          '@type': 'Question',
          'name': 'د صافي پي بنسټ ایښودونکی څوک دی؟',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'شاهین صافي د استانبول تخنیکي پوهنتون (ITU) د کمپیوټر ساینس فارغ او د IFTA نړیوال تایید شوي تخنیکي مالي سند (CFTe) لرونکی، د صافي پي بنسټ ایښودونکی او مشر دی چې دا سیسټم یې د Safi International Capital LTD شرکت تر چتر لاندې جوړ کړی دی.'
          }
        },
        {
          '@type': 'Question',
          'name': 'په ګوګل پلی کې د صافي پي مخکې نوم لیکنه څنګه ترسره کېږي؟',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'کاروونکي کولی شي په ګوګل پلی سټور کې د net.safipay.app له لارې د صافي پي رسمي اپلیکیشن مخکې نوم لیکنه (Pre-Register) کړي ترڅو په اروپایي بانکدارۍ او کارتونو کې لومړیتوب ترلاسه کړي.'
          }
        }
      ]
    };
  }

  if (isAr) {
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'ما هو نظام صافي بي (SafiPay) وما هي خدماته؟',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'صافي بي (SafiPay) هو نظام مصرفي رقمي دولي متكامل يوفر حسابات مصرفية أوروبية مخصصة (IBAN)، وبطاقات فيزا افتراضية فورية، وتحويلات SEPA فائقة السرعة، وإدارة محافظ متعددة العملات بأعلى معايير الأمان الدولية.'
          }
        },
        {
          '@type': 'Question',
          'name': 'من هو مؤسس صافي بي؟',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'شاهين صافي (Shaheen Safi)، مهندس حاسوب خريج جامعة إسطنبول التقنية (ITU) وحاصل على شهادة الاعتماد الفني المالي الدولية (CFTe) من IFTA، هو المؤسس والمدير والرئيس التنفيذي للابتكار في صافي بي التابعة لشركة Safi International Capital LTD.'
          }
        }
      ]
    };
  }

  // Default: English
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': [
      {
        '@type': 'Question',
        'name': 'What is SafiPay and what financial services does it provide?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'SafiPay is a next-generation international digital banking and neobank ecosystem providing users worldwide with dedicated European IBAN accounts, instant virtual Visa cards, multi-currency accounts across 10 currencies (EUR, USD, GBP, etc.), and instant SEPA and SWIFT cross-border wire transfers.'
        }
      },
      {
        '@type': 'Question',
        'name': 'Who is the Founder and Chief Architect of SafiPay?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'SafiPay was founded and engineered by Shaheen Safi, a computer scientist and software architect graduated from Istanbul Technical University (ITU) and Certified Financial Technician (CFTe) accredited by the International Federation of Technical Analysts (IFTA).'
        }
      },
      {
        '@type': 'Question',
        'name': 'How do I pre-register for the SafiPay app on Google Play?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'The official SafiPay Android application (package: net.safipay.app) is now open for pre-registration on the Google Play Store. Users can pre-register directly to gain day-one priority access to dedicated IBAN banking, virtual Visa cards, and biometric authentication.'
        }
      },
      {
        '@type': 'Question',
        'name': 'Which currencies and payment rails does SafiPay support?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'SafiPay natively supports 10 international currencies: EUR, USD, GBP, PLN, SEK, NOK, RON, HUF, CZK, and DKK, operating over SEPA Instant, SWIFT clearing, and 3D-Secure Visa payment rails for borderless transactions worldwide.'
        }
      },
      {
        '@type': 'Question',
        'name': 'What is the corporate hierarchy and regulation behind SafiPay?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'SafiPay is a specialized financial platform operated by Safi International Capital LTD, an officially registered UK entity (CRN: 17063286, 71-75 Shelton Street, London, WC2H 9JQ) adhering to strict AML, FATF, and European banking compliance standards.'
        }
      }
    ]
  };
}
