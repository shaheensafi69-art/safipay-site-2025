export type DepartmentSlug =
  | 'compliance'
  | 'contact'
  | 'information'
  | 'legal'
  | 'communications'
  | 'onboarding'
  | 'support'
  | 'finance'
  | 'security';

export interface CharterArticle {
  number: number;
  chapter: string;
  standardRef: string;
  title: string;
  body: string;
}

export interface DepartmentSpec {
  slug: DepartmentSlug;
  email: string;
  badge: string;
  badgeFa: string;
  title: string;
  titleFa: string;
  subtitle: string;
  subtitleFa: string;
  standards: string[];
  contactEnabled: boolean;
  domainChapters: Array<{
    chapterTitle: string;
    chapterTitleFa: string;
    standardRef: string;
    articles: Array<{ title: string; titleFa: string; body: string; bodyFa: string }>;
  }>;
}

const SAFIPAY_CORE_CHAPTERS = [
  {
    chapterTitle: 'Chapter I — Corporate Governance, Legal Identity & European Regulatory Alignment',
    chapterTitleFa: 'فصل اول — حاکمیت شرکتی، هویت حقوقی و انطباق با استانداردهای بانکی اروپا',
    standardRef: 'UK Companies Act 2006 • PSD2/PSD3 • EBA Guidelines',
    articles: [
      {
        title: 'Corporate Legal Identity & Registered Domicile',
        titleFa: 'هویت حقوقی شرکت و اقامتگاه قانونی ثبت‌شده',
        body: 'SafiPay and Safi TopUp are commercial financial technology brands operated by SAFI INTERNATIONAL CAPITAL LTD, incorporated in England and Wales under Company Registration Number 17063286, with its registered office at 71-75 Shelton Street, Covent Garden, London WC2H 9JQ, United Kingdom.',
        bodyFa: 'صافی‌پی (SafiPay) و صافی تاپ‌آپ (Safi TopUp) برندهای فناوری مالی متعلق به شرکت SAFI INTERNATIONAL CAPITAL LTD هستند که در انگلستان و ولز به شماره ثبت ۱۷۰۶۳۲۸۶ و نشانی قانونی 71-75 Shelton Street, Covent Garden, London WC2H 9JQ به ثبت رسیده است.',
      },
      {
        title: 'Financial Technology Classification & Partner Scope',
        titleFa: 'طبقه‌بندی فناوری مالی و چارچوب شرکای زیرساختی',
        body: 'SafiPay operates as an international financial technology platform interfacing with licensed card issuers, payment processors, and blockchain custody providers. SafiPay does not represent itself as a deposit-taking commercial bank where independent banking licenses are held by partner institutions.',
        bodyFa: 'صافی‌پی به‌عنوان یک پلتفرم فناوری مالی بین‌المللی با صادرکنندگان مجاز کارت، پردازشگرهای پرداخت و ارائه‌دهندگان زیرساخت بلاک‌چین همکاری می‌کند و خود را به‌عنوان بانک سنتی سپرده‌پذیر معرفی نمی‌کند.',
      },
      {
        title: 'European Payment Services Directive (PSD2 / PSD3) Alignment',
        titleFa: 'هم‌راستایی با دستورالعمل خدمات پرداخت اروپا (PSD2 / PSD3)',
        body: 'All payment initiation, account access, and Strong Customer Authentication (SCA) workflows are engineered in alignment with Directive (EU) 2015/2366 (PSD2) and evolving PSD3 transparency, fraud-liability, and consumer-protection benchmarks.',
        bodyFa: 'تمامی فرآیندهای پرداخت، دسترسی به حساب و احراز هویت قوی مشتری (SCA) هم‌راستا با دستورالعمل (EU) 2015/2366 (PSD2) و استانداردهای شفافیت و حفاظت از مصرف‌کننده PSD3 طراحی شده‌اند.',
      },
      {
        title: 'European Banking Authority (EBA) ICT & Security Risk Management',
        titleFa: 'مدیریت ریسک فناوری اطلاعات و امنیت اداره بانکداری اروپا (EBA)',
        body: 'SafiPay applies the EBA Guidelines on ICT and Security Risk Management (EBA/GL/2019/04) covering cryptographic key lifecycle, access segregation, audit logging, and operational resilience.',
        bodyFa: 'صافی‌پی رهنمودهای اداره بانکداری اروپا در مدیریت ریسک ICT و امنیت (EBA/GL/2019/04) را در چرخه کلیدهای رمزنگاری، تفکیک دسترسی‌ها و ثبت لاگ‌های ممیزی اعمال می‌کند.',
      },
      {
        title: 'Digital Operational Resilience Act (DORA) Preparedness',
        titleFa: 'آمادگی انطباق با قانون تاب‌آوری عملیاتی دیجیتال اروپا (DORA)',
        body: 'Infrastructure monitoring, third-party provider risk registers, incident classification, and automated failover procedures are structured to align with Regulation (EU) 2022/2554 (DORA) operational resilience principles.',
        bodyFa: 'پایش زیرساخت، مدیریت ریسک ارائه‌دهندگان ثالث، طبقه‌بندی رخدادها و بازیابی خودکار مطابق اصول قانون تاب‌آوری عملیاتی دیجیتال اروپا (DORA - Regulation (EU) 2022/2554) ساختاریافته است.',
      },
      {
        title: 'Anti-Money Laundering Directives (5AMLD & 6AMLD)',
        titleFa: 'انطباق با دستورالعمل‌های پنجم و ششم مبارزه با پولشویی (5AMLD / 6AMLD)',
        body: 'Customer onboarding, ongoing transaction monitoring, beneficial ownership verification, and suspicious activity escalation follow European Union 5AMLD and 6AMLD risk-based standards alongside FATF Recommendations.',
        bodyFa: 'پذیرش مشتری، پایش مستمر تراکنش‌ها، احراز ذی‌نفع نهایی و گزارش‌دهی فعالیت‌های مشکوک بر پایه دستورالعمل‌های 5AMLD و 6AMLD اتحادیه اروپا و توصیه‌های FATF انجام می‌شود.',
      },
      {
        title: 'EU & UK General Data Protection Regulation (GDPR)',
        titleFa: 'مقررات عمومی حفاظت از داده‌های اروپا و بریتانیا (GDPR)',
        body: 'Personal data is processed strictly under documented lawful bases (contractual necessity, legal obligation, legitimate interest, or explicit consent) in compliance with Regulation (EU) 2016/679 and the UK Data Protection Act 2018.',
        bodyFa: 'داده‌های شخصی صرفاً بر اساس مبانی قانونی مستند (ضرورت قراردادی، تکلیف قانونی، منافع مشروع یا رضایت صریح) و مطابق GDPR اروپا و قانون حفاظت از داده بریتانیا ۲۰۱۸ پردازش می‌شوند.',
      },
      {
        title: 'Data Minimization & Purpose Limitation',
        titleFa: 'حداقل‌سازی داده و محدودیت هدف پردازش',
        body: 'SafiPay collects only identity, contact, device, and financial attributes strictly required to deliver requested services, prevent fraud, and satisfy statutory recordkeeping duties.',
        bodyFa: 'صافی‌پی تنها اطلاعات هویتی، تماسی، دستگاهی و مالی ضروری برای ارائه خدمات، پیشگیری از تقلب و انجام تکالیف قانونی را جمع‌آوری می‌کند.',
      },
      {
        title: 'Statutory Retention vs. Erasure Rights',
        titleFa: 'تعادل میان نگهداری قانونی اسناد و حق حذف حساب',
        body: 'Customers may initiate genuine account deletion directly inside the SafiPay app under Apple Guideline 5.1.1(v) and GDPR Article 17, while mandatory AML and accounting ledger records remain archived under restricted legal retention.',
        bodyFa: 'کاربران می‌توانند حذف واقعی حساب را مستقیماً از داخل اپلیکیشن صافی‌پی درخواست کنند؛ هم‌زمان سوابق الزامی ضدپولشویی و دفتر کل مالی تحت نگهداری محدود قانونی حفظ می‌شوند.',
      },
      {
        title: 'European Accessibility Act & WCAG 2.2 AA',
        titleFa: 'دسترس‌پذیری دیجیتال و استاندارد WCAG 2.2 AA',
        body: 'Public corporate portals and customer interfaces are engineered for keyboard navigation, screen-reader semantics, high-contrast legibility, and RTL/LTR multilingual rendering.',
        bodyFa: 'درگاه‌های عمومی شرکت و رابط‌های کاربری برای ناوبری صفحه‌کلید، خوانایی بالا، برچسب‌های صفحه‌خوان و نمایش دقیق راست‌به‌چپ و چپ‌به‌راست طراحی شده‌اند.',
      },
      {
        title: 'Multilingual Communication Charter',
        titleFa: 'منشور ارتباطات چندزبانه بین‌المللی',
        body: 'SafiPay serves a global user base across English, Persian, Dari, Pashto, Arabic, French, German, Turkish, and Russian with standardized financial terminology.',
        bodyFa: 'صافی‌پی به کاربران جهانی در زبان‌های انگلیسی، فارسی، دری، پشتو، عربی، فرانسوی، آلمانی، ترکی و روسی با واژگان استاندارد مالی خدمات ارائه می‌دهد.',
      },
      {
        title: 'Transparent Fee & FX Disclosure Standard',
        titleFa: 'استاندارد شفافیت کامل کارمزدها و نرخ تبدیل ارز',
        body: 'All card issuance fees, top-up commissions, Visa Direct fees, blockchain network fees, and FX markups are disclosed prior to transaction confirmation with zero hidden deductions.',
        bodyFa: 'تمام کارمزدهای صدور کارت، شارژ، Visa Direct، کارمزد شبکه بلاک‌چین و مابه‌التفاوت تبدیل ارز پیش از تایید نهایی تراکنش به‌صورت شفاف نمایش داده می‌شوند.',
      },
    ],
  },
  {
    chapterTitle: 'Chapter II — SafiPay Dual-Wallet, Card, Crypto & Digital Commerce Architecture',
    chapterTitleFa: 'فصل دوم — معماری کیف پول دوگانه، کارت‌های ویزا، رمزارز و تجارت دیجیتال صافی‌پی',
    standardRef: 'PCI-DSS • ISO 20022 • Double-Entry Ledger',
    articles: [
      {
        title: 'Strict Segregation of USD Card Wallet & Crypto Vault',
        titleFa: 'تفکیک کامل کیف پول دلاری کارت و خزانه رمزارزی',
        body: 'SafiPay operates a dual-wallet architecture separating the USD-denominated Card Wallet (powered by KTAP card infrastructure) from the independent Cryptocurrency Vault (powered by Tatum).',
        bodyFa: 'صافی‌پی دارای معماری دوگانه است که کیف پول دلاری کارت (مبتنی بر زیرساخت KTAP) را به‌طور کامل از کیف پول مستقل رمزارزی (مبتنی بر Tatum) تفکیک می‌کند.',
      },
      {
        title: 'Double-Entry Accounting Ledger Integrity',
        titleFa: 'یکپارچگی دفتر کل حسابداری دوطرفه',
        body: 'Every balance movement—deposits, P2P transfers, card loads, unloads, and digital orders—is recorded atomically in an immutable double-entry PostgreSQL ledger with idempotency protection.',
        bodyFa: 'هر جابه‌جایی مالی شامل واریز، انتقال نفر به نفر، شارژ کارت، بازگشت وجه و خرید دیجیتال به‌صورت اتمیک در دفتر کل دوطرفه با محافظت Idempotency ثبت می‌شود.',
      },
      {
        title: 'Virtual Visa Card Issuance & Lifecycle Controls',
        titleFa: 'صدور کارت ویزای مجازی و کنترل‌های چرخه عمر کارت',
        body: 'Eligible KYC-verified customers can issue Virtual Visa Cards, freeze or unfreeze cards instantaneously, monitor 3DS challenges, and review itemized card statements.',
        bodyFa: 'مشتریان احراز هویت‌شده می‌توانند کارت ویزای مجازی صادر کنند، کارت را آنی مسدود یا آزاد نمایند، چالش‌های 3DS را تایید کنند و صورت‌حساب دقیق دریافت نمایند.',
      },
      {
        title: 'PCI-DSS Compliant Card Data Handling',
        titleFa: 'نگهداری و نمایش امن اطلاعات کارت مطابق PCI-DSS',
        body: 'Sensitive card credentials (PAN and CVV) are delivered through isolated single-use or time-limited tokenized frames so raw card numbers never pass through unencrypted application logs.',
        bodyFa: 'اطلاعات حساس کارت (شماره کارت و CVV) صرفاً از طریق فریم‌ها و توکن‌های یک‌بارمصرف با انقضای کوتاه‌مدت نمایش داده می‌شوند.',
      },
      {
        title: 'Load & Unload Inter-Wallet Settlement',
        titleFa: 'عملیات شارژ (Load) و بازگشت وجه (Unload) بین کیف پول‌ها',
        body: 'Customers can load funds from their Tatum Crypto Vault into their USD Card Wallet or unload eligible card balances back to their crypto wallet subject to transparent fees and settlement checks.',
        bodyFa: 'کاربران می‌توانند موجودی کیف پول کریپتو را به کارت ویزا منتقل (Load) یا موجودی کارت را به کیف پول رمزارزی بازگردانند (Unload).',
      },
      {
        title: 'Multi-Network Blockchain Custody (USDT & USDC)',
        titleFa: 'نگهداری چندشبکه‌ای رمزارزها (USDT و USDC)',
        body: 'The Tatum Crypto Vault supports USDT and USDC across configured networks such as TRON (TRC-20) and Polygon, enforcing minimum deposit thresholds and finality confirmation counts.',
        bodyFa: 'خزانه رمزارزی صافی‌پی از USDT و USDC روی شبکه‌هایی مانند TRON (TRC-20) و Polygon با بررسی حداقل واریز و تاییدیه‌های نهایی بلاک‌چین پشتیبانی می‌کند.',
      },
      {
        title: 'Irreversibility of On-Chain Cryptocurrency Transfers',
        titleFa: 'غیرقابل بازگشت بودن تراکنش‌های بلاک‌چینی',
        body: 'Blockchain transactions broadcast to public networks cannot be reversed once confirmed. Sending unsupported assets or using an incorrect network may result in permanent loss.',
        bodyFa: 'تراکنش‌های بلاک‌چینی پس از تایید غیرقابل بازگشت هستند و واریز روی شبکه اشتباه یا توکن پشتیبانی‌نشده ممکن است موجب از دست رفتن دائمی دارایی شود.',
      },
      {
        title: 'Stripe, Apple Pay, Google Pay & PayPal Funding Rails',
        titleFa: 'مسیرهای پرداخت بین‌المللی Stripe، Apple Pay و Google Pay',
        body: 'SafiPay integrates Stripe payment rails supporting eligible bank cards, Apple Pay, and Google Pay with authoritative server-side webhook reconciliation before wallet crediting.',
        bodyFa: 'صافی‌پی درگاه‌های Stripe، Apple Pay و Google Pay را با تطبیق قطعی وب‌هوک سمت سرور پیش از شارژ کیف پول یکپارچه کرده است.',
      },
      {
        title: 'Visa Direct Incoming Payout Routing',
        titleFa: 'مسیر دریافت وجه Visa Direct',
        body: 'Eligible cards may receive supported incoming Visa Direct transfers subject to external sender platform rules, issuer limits, and compliance screening.',
        bodyFa: 'کارت‌های واجد شرایط می‌توانند تراکنش‌های ورودی Visa Direct را مطابق مقررات پلتفرم مبدأ و کنترل‌های انطباق دریافت کنند.',
      },
      {
        title: 'Peer-to-Peer (@SafiTag) Instant Transfers & Payment Requests',
        titleFa: 'انتقال آنی نفر به نفر (@SafiTag) و درخواست وجه',
        body: 'Verified SafiPay members can send funds or issue payment requests to saved contacts using @SafiTag identifiers with PIN/biometric step-up verification.',
        bodyFa: 'کاربران تاییدشده می‌توانند از طریق @SafiTag به مخاطبین خود پول ارسال کنند یا درخواست پرداخت ثبت نمایند.',
      },
      {
        title: 'Safi TopUp — Global Airtime, Data, eSIM & Gift Cards',
        titleFa: 'صافی تاپ‌آپ — شارژ بین‌المللی، اینترنت، eSIM و گیفت کارت',
        body: 'Safi TopUp provides digital mobile airtime, data bundles, international eSIM plans, and digital gift cards powered by verified live catalog providers.',
        bodyFa: 'سرویس Safi TopUp خدمات شارژ موبایل، بسته اینترنت، eSIM بین‌المللی و گیفت کارت دیجیتال را از طریق کاتالوگ زنده ارائه می‌دهد.',
      },
      {
        title: 'Safi AI — Intelligent Financial Support Assistant',
        titleFa: 'Safi AI — دستیار هوشمند پشتیبانی مالی صافی‌پی',
        body: 'Safi AI delivers 24/7 multilingual automated troubleshooting with strict data-isolation guardrails and seamless escalation to authorized human specialists.',
        bodyFa: 'هوش مصنوعی Safi AI پشتیبانی چندزبانه ۲۴ ساعته را با محدودیت‌های سخت‌گیرانه امنیتی و انتقال به پشتیبان انسانی ارائه می‌دهد.',
      },
    ],
  },
];

const DEPT_CONFIGS: Record<
  DepartmentSlug,
  {
    email: string;
    badge: string;
    badgeFa: string;
    title: string;
    titleFa: string;
    subtitle: string;
    subtitleFa: string;
    standards: string[];
    contactEnabled: boolean;
    themes: Array<{ name: string; nameFa: string; ref: string; focus: string; focusFa: string }>;
  }
> = {
  compliance: {
    email: 'compliance@safipay.net',
    badge: 'European AML / KYC & Compliance Charter',
    badgeFa: 'منشور انطباق، مبارزه با پولشویی و احراز هویت اروپا',
    title: 'Compliance Department',
    titleFa: 'دپارتمان انطباق و قوانین (Compliance)',
    subtitle: 'Comprehensive governance governing KYC/KYB verification, 5AMLD/6AMLD anti-money laundering controls, sanctions screening, and source-of-funds reviews.',
    subtitleFa: 'چارچوب جامع حاکم بر احراز هویت (KYC/KYB)، کنترل‌های ضدپولشویی 5AMLD/6AMLD، پایش تحریم‌ها و بررسی منشأ وجوه.',
    standards: ['5AMLD / 6AMLD', 'FATF Recommendations', 'EBA Risk Guidelines', 'EU Sanctions Regimes', 'GDPR Art. 17 & 32'],
    contactEnabled: true,
    themes: [
      { name: 'Chapter III — KYC & KYB Identity Verification Standards', nameFa: 'فصل سوم — استانداردهای احراز هویت KYC و KYB', ref: '5AMLD • eIDAS', focus: 'Identity document verification, liveness selfie validation, proof of address, and re-verification rules', focusFa: 'بررسی مدارک هویتی، اعتبارسنجی ویدیوی زنده، اثبات محل سکونت و قوانین احراز مجدد' },
      { name: 'Chapter IV — AML, CFT & Sanctions Screening Controls', nameFa: 'فصل چهارم — کنترل‌های ضدپولشویی، تامین مالی تروریسم و تحریم‌ها', ref: '6AMLD • OFAC • EU Lists', focus: 'Continuous sanctions screening, PEP enhanced due diligence, and suspicious activity escalation', focusFa: 'پایش مستمر لیست‌های تحریمی، بررسی مضاعف اشخاص سیاسی (PEP) و ارجاع موارد مشکوک' },
      { name: 'Chapter V — Transaction Monitoring & Source of Funds', nameFa: 'فصل پنجم — پایش تراکنش‌ها و احراز منشأ وجوه', ref: 'EBA/GL/2021/02', focus: 'Velocity thresholds, cross-border transfer checks, crypto provenance, and proof-of-funds requests', focusFa: 'کنترل سقف‌های تراکنش، بررسی انتقالات فرامرزی، رهگیری منشأ رمزارز و درخواست مدارک مالی' },
      { name: 'Chapter VI — Account Restrictions, Appeals & Recordkeeping', nameFa: 'فصل ششم — محدودیت حساب‌ها، اعتراضات و نگهداری سوابق قانونی', ref: 'GDPR • AML Retention', focus: 'Compliance freeze reviews, appeal submission rights, non-confiscation of lawful balances, and 5-year audit retention', focusFa: 'بررسی مسدودی‌های انطباقی، حق ثبت اعتراض، حفظ کامل موجودی قانونی و نگهداری ۵ ساله سوابق' },
    ],
  },
  contact: {
    email: 'contact@safipay.net',
    badge: 'Corporate Relations & Institutional Governance',
    badgeFa: 'روابط شرکتی، همکاری‌های تجاری و حاکمیت نهادی',
    title: 'Corporate Contact',
    titleFa: 'دپارتمان ارتباطات شرکتی (Contact)',
    subtitle: 'Official corporate gateway for institutional partnerships, card-issuing alliances, media relations, and executive coordination at SAFI INTERNATIONAL CAPITAL LTD.',
    subtitleFa: 'درگاه رسمی شرکت SAFI INTERNATIONAL CAPITAL LTD برای همکاری‌های تجاری، شراکت‌های نهادی، رسانه و هماهنگی مدیریتی.',
    standards: ['UK Companies Act 2006', 'ISO 27001 Governance', 'EU Transparency Rules', 'WCAG 2.2 AA'],
    contactEnabled: true,
    themes: [
      { name: 'Chapter III — Institutional & Banking Partner Onboarding', nameFa: 'فصل سوم — همکاری‌های نهادی و شرکای بانکی', ref: 'EBA Outsourcing GL', focus: 'Due diligence for payment processors, card issuers, liquidity partners, and telecom aggregators', focusFa: 'ارزیابی شرکای پردازش پرداخت، صادرکنندگان کارت، تامین‌کنندگان نقدینگی و اپراتورهای مخابراتی' },
      { name: 'Chapter IV — Commercial Cooperation & Enterprise API Access', nameFa: 'فصل چهارم — همکاری‌های تجاری و دسترسی سازمانی', ref: 'PSD2 Open API', focus: 'B2B partner evaluation, commercial agreements, SLA commitments, and sandbox onboarding', focusFa: 'ارزیابی شرکای تجاری B2B، قراردادهای رسمی، توافق‌نامه سطح خدمات (SLA) و تست آزمایشی' },
      { name: 'Chapter V — Media, Press & Brand Representation', nameFa: 'فصل پنجم — روابط عمومی، رسانه و نمایندگی برند', ref: 'BIMI • Brand Charter', focus: 'Authorized press statements, brand logo usage rules, and protection against brand impersonation', focusFa: 'بیانیه‌های رسمی رسانه‌ای، قوانین استفاده از لوگوی صافی‌پی و مقابله با جعل برند' },
      { name: 'Chapter VI — Routing, SLAs & Anti-Bribery Commitments', nameFa: 'فصل ششم — زمان‌بندی پاسخ‌گویی و منشور ضدفساد', ref: 'UK Bribery Act 2010', focus: 'Departmental escalation SLAs, anti-corruption standards, and conflict-of-interest disclosures', focusFa: 'تعهدات زمان پاسخ‌گویی، قوانین ضد رشوه‌خواری بریتانیا و شفافیت تعارض منافع' },
    ],
  },
  information: {
    email: 'info@safipay.net',
    badge: 'Public Transparency & Product Disclosure Charter',
    badgeFa: 'منشور شفافیت عمومی و معرفی استانداردهای محصول',
    title: 'Information Department',
    titleFa: 'دپارتمان اطلاعات عمومی (Information)',
    subtitle: 'Authoritative public reference covering SafiPay products, active vs. roadmap capabilities, geographic eligibility, and European transparency benchmarks.',
    subtitleFa: 'مرجع رسمی عمومی درباره خدمات فعال صافی‌پی، تفاوت قابلیت‌های فعال و آینده، و استانداردهای شفافیت اروپا.',
    standards: ['EU Consumer Rights', 'PSD2 Transparency', 'ISO 20022', 'GDPR Art. 12'],
    contactEnabled: true,
    themes: [
      { name: 'Chapter III — Active Product Scope vs. Roadmap Services', nameFa: 'فصل سوم — خدمات فعال فعلی در برابر نقشه راه آینده', ref: 'EU Unfair Practices Dir.', focus: 'Clear distinction between live USD/Crypto/TopUp services and planned multi-currency IBAN expansions', focusFa: 'تفکیک شفاف میان خدمات فعال فعلی (کارت دلاری، کریپتو، تاپ‌آپ) و طرح‌های آتی' },
      { name: 'Chapter IV — Geographic Eligibility & Jurisdictional Availability', nameFa: 'فصل چهارم — دسترسی جغرافیایی و محدودیت‌های منطقه‌ای', ref: 'EEA / UK / Global', focus: 'Country eligibility rules, supported mobile networks for TopUp/eSIM, and restricted jurisdictions', focusFa: 'قوانین دسترسی کشورها، شبکه‌های پشتیبانی‌شده برای eSIM/TopUp و مناطق محدودشده' },
      { name: 'Chapter V — Technical Standards & Interoperability', nameFa: 'فصل پنجم — استانداردهای فنی و تعامل‌پذیری سیستم‌ها', ref: 'SEPA • ISO 20022 • TLS 1.3', focus: 'API security standards, TLS 1.3 encryption, mobile/web parity, and uptime transparency', focusFa: 'استانداردهای رمزنگاری TLS 1.3، هماهنگی اپ موبایل و وب و شفافیت پایداری سرویس' },
      { name: 'Chapter VI — Public Inquiries & Educational Resources', nameFa: 'فصل ششم — پاسخ به پرسش‌های عمومی و آموزش مالی', ref: 'EBA Financial Literacy', focus: 'Public inquiry handling, Safi Academy guidance, and verified official domain directory', focusFa: 'مدیریت پرسش‌های عمومی، منابع آموزشی صافی اکادمی و فهرست دامنه‌های رسمی' },
    ],
  },
  legal: {
    email: 'legal@safipay.net',
    badge: 'European Legal Center & Data Protection Charter',
    badgeFa: 'مرکز حقوقی اروپا و منشور حفاظت از داده‌ها',
    title: 'Legal Department',
    titleFa: 'دپارتمان حقوقی (Legal)',
    subtitle: 'Official legal governance covering Terms of Service, UK/EU GDPR Privacy Charter, Cookie Controls, Complaints Resolution, and Partner Disclosures.',
    subtitleFa: 'چارچوب رسمی حقوقی شامل شرایط خدمات، منشور حریم خصوصی GDPR، سیاست کوکی، رسیدگی به شکایات و افشاهای قانونی.',
    standards: ['EU GDPR 2016/679', 'UK DPA 2018', 'ePrivacy Directive', 'PSD2 Liability Rules', 'EU Consumer ADR'],
    contactEnabled: true,
    themes: [
      { name: 'Chapter III — Contractual Terms, Liability & Dispute Resolution', nameFa: 'فصل سوم — شروط قراردادی، مسئولیت‌ها و حل اختلاف', ref: 'England & Wales Law', focus: 'Binding user agreement, force majeure, limitation of liability, and formal complaint escalation', focusFa: 'تعهدات قراردادی، فورس ماژور، حدود مسئولیت و فرآیند رسمی حل اختلاف' },
      { name: 'Chapter IV — GDPR & UK Data Protection Rights', nameFa: 'فصل چهارم — حقوق حفاظت از داده تحت GDPR و قانون بریتانیا', ref: 'GDPR Art. 15–22', focus: 'Right of access, rectification, erasure, restriction, data portability, and objection', focusFa: 'حق دسترسی، اصلاح، حذف، محدودسازی پردازش، انتقال‌پذیری داده و اعتراض' },
      { name: 'Chapter V — International Data Transfers & Subprocessors', nameFa: 'فصل پنجم — انتقال بین‌المللی داده و پردازشگران همکار', ref: 'SCCs • UK IDTA', focus: 'Standard Contractual Clauses, Cloudflare R2, Supabase, Stripe, KTAP, and Tatum data safeguards', focusFa: 'بندهای قراردادی استاندارد (SCC) و تضمین‌های امنیتی در پردازشگران همکار' },
      { name: 'Chapter VI — Cookie Governance, IP & Regulatory Notices', nameFa: 'فصل ششم — سیاست کوکی‌ها، مالکیت فکری و اخطاریه‌های قانونی', ref: 'ePrivacy • Trade Marks', focus: 'Essential vs. consent cookies, SafiPay intellectual property protection, and lawful authority requests', focusFa: 'تفکیک کوکی‌های ضروری، حفاظت از مالکیت فکری صافی‌پی و پاسخ به مراجع قضایی' },
    ],
  },
  communications: {
    email: 'no-reply@safipay.net',
    badge: 'Automated Mail Infrastructure & Anti-Phishing Charter',
    badgeFa: 'زیرساخت ارتباطات خودکار و منشور مقابله با فیشینگ',
    title: 'Automated Communications',
    titleFa: 'ارتباطات خودکار و امنیتی (No-Reply)',
    subtitle: 'Governance of the SafiPay Intelligent Mail Engine (SIME), SPF/DKIM/DMARC/BIMI email authentication, OTP delivery hygiene, and anti-phishing verification.',
    subtitleFa: 'چارچوب حاکم بر موتور هوشمند ایمیل صافی‌پی (SIME)، احراز هویت دامنه SPF/DKIM/DMARC/BIMI، ارسال امن OTP و پیشگیری از فیشینگ.',
    standards: ['SPF (RFC 7208)', 'DKIM (RFC 6376)', 'DMARC (RFC 7489)', 'BIMI SVG Tiny PS', 'TLS 1.3 Transport'],
    contactEnabled: false,
    themes: [
      { name: 'Chapter III — SafiPay Intelligent Mail Engine (SIME) Architecture', nameFa: 'فصل سوم — معماری موتور هوشمند ایمیل صافی‌پی (SIME)', ref: 'SIME • Signature Mail', focus: 'Centralized template registry, priority queuing (P0 OTP bypass), idempotency, and audit masking', focusFa: 'رجیستری متمرکز قالب‌ها، اولویت‌بندی صف (ارسال فوری OTP)، کلید یکتای عدم تکرار و ماسک لاگ‌ها' },
      { name: 'Chapter IV — Domain Authentication (SPF, DKIM, DMARC & BIMI)', nameFa: 'فصل چهارم — احراز هویت دامنه (SPF، DKIM، DMARC و BIMI)', ref: 'RFC 7208 / 6376 / 7489', focus: '2048-bit RSA DKIM signing, Hostinger SPF authorization, DMARC alignment, and BIMI brand readiness', focusFa: 'امضای دیجیتال DKIM 2048-bit، تایید SPF، هم‌ترازی DMARC و آماده‌سازی BIMI' },
      { name: 'Chapter V — Smart OTP Delivery & Zero-Logging Privacy', nameFa: 'فصل پنجم — ارسال هوشمند کد OTP و عدم ثبت متن رمز', ref: 'PSD2 SCA • Privacy-First', focus: 'Contiguous 6-digit codes, multipart text/plain + HTML, zero tracking pixels, and zero OTP database logging', focusFa: 'کد ۶ رقمی پیوسته، فرمت دوگانه متن و HTML، حذف پیکسل ردیاب و عدم ذخیره OTP در لاگ‌ها' },
      { name: 'Chapter VI — Anti-Phishing Verification & Customer Guidance', nameFa: 'فصل ششم — تشخیص ایمیل جعلی و راهنمای امنیت کاربر', ref: 'NCSC • ENISA Guidance', focus: 'How to verify @safipay.net headers, why no-reply never accepts replies, and phishing escalation', focusFa: 'نحوه تشخیص ایمیل رسمی @safipay.net، عدم پاسخ‌گویی به no-reply و گزارش فیشینگ' },
    ],
  },
  onboarding: {
    email: 'onboarding@safipay.net',
    badge: 'European Customer Onboarding & Eligibility Charter',
    badgeFa: 'منشور پذیرش مشتریان و احراز صلاحیت اروپا',
    title: 'Customer Onboarding',
    titleFa: 'دپارتمان پذیرش مشتریان (Onboarding)',
    subtitle: 'Structured governance for account registration, identity document acceptance, liveness verification, and activation lifecycle management.',
    subtitleFa: 'چارچوب ساختاریافته برای ثبت‌نام حساب، پذیرش مدارک هویتی، تایید ویدیویی چهره و فعال‌سازی کامل حساب.',
    standards: ['eIDAS / ETSI TS 119 461', '5AMLD KYC', 'GDPR Art. 6', 'WCAG 2.2 AA'],
    contactEnabled: true,
    themes: [
      { name: 'Chapter III — Registration Prerequisites & Eligibility Criteria', nameFa: 'فصل سوم — پیش‌نیازهای ثبت‌نام و معیارهای صلاحیت', ref: '5AMLD • Age 18+', focus: 'Minimum age verification, single-account-per-person policy, and duplicate identity guards', focusFa: 'شرط سن قانونی ۱۸ سال، سیاست یک حساب برای هر شخص و جلوگیری از ثبت هویت تکراری' },
      { name: 'Chapter IV — Identity Document & Biometric Liveness Rules', nameFa: 'فصل چهارم — قوانین مدارک هویتی و اعتبارسنجی بیومتریک', ref: 'ETSI TS 119 461', focus: 'Passport, national ID (including non-expiring IDs), residence permit, and guided liveness video', focusFa: 'پاسپورت، کارت ملی (از جمله کارت‌های بدون تاریخ انقضا)، کارت اقامت و ویدیوی زنده' },
      { name: 'Chapter V — Proof of Address & Profile Locking Integrity', nameFa: 'فصل پنجم — اثبات محل سکونت و قفل اطلاعات تاییدشده', ref: 'EBA CDD Guidelines', focus: 'Accepted utility/bank/residency proofs, locked verified profile fields, and formal address appeals', focusFa: 'مدارک معتبر محل سکونت، قفل اطلاعات تاییدشده پس از KYC و فرآیند تغییر آدرس' },
      { name: 'Chapter VI — Activation, Post-KYC Provisioning & Resubmission', nameFa: 'فصل ششم — فعال‌سازی، تخصیص ولت و ارسال مجدد مدارک', ref: 'Tatum + KTAP Provisioning', focus: 'Automatic crypto address provisioning upon KYC approval and transparent resubmission reasons', focusFa: 'ساخت خودکار آدرس‌های رمزارزی پس از تایید KYC و شفافیت دلایل ارسال مجدد مدارک' },
    ],
  },
  support: {
    email: 'support@safipay.net',
    badge: 'Customer Support & Consumer Protection Charter',
    badgeFa: 'منشور پشتیبانی مشتریان و حمایت از مصرف‌کننده',
    title: 'Customer Support',
    titleFa: 'دپارتمان پشتیبانی مشتریان (Support)',
    subtitle: 'Standards governing Safi AI triage, human ticket escalation, incident SLAs, Safi TopUp order resolution, and formal consumer complaint handling.',
    subtitleFa: 'استانداردهای حاکم بر دستیار هوشمند Safi AI، ارجاع به پشتیبان انسانی، رسیدگی به سفارشات Safi TopUp و شکایات مشتریان.',
    standards: ['EBA Complaints GL', 'EU ADR Directive', 'ISO 10002', 'GDPR Art. 32'],
    contactEnabled: true,
    themes: [
      { name: 'Chapter III — Multi-Channel Support & Safi AI Escalation', nameFa: 'فصل سوم — پشتیبانی چندکاناله و ارجاع از Safi AI', ref: 'EBA/GL/2018/06', focus: 'In-app live chat, Safi AI context handover, ticket reference tracking, and verified support hours', focusFa: 'چت زنده داخل اپ، انتقال هوشمند زمینه گفتگو از Safi AI، شماره پیگیری و ساعات پاسخ‌گویی' },
      { name: 'Chapter IV — Card, Wallet & Payment Incident Handling', nameFa: 'فصل چهارم — رسیدگی به رخدادهای کارت، کیف پول و پرداخت', ref: 'PSD2 Art. 71–74', focus: 'Declined card diagnostics, pending authorization timelines, Stripe reconciliation, and unauthorized alerts', focusFa: 'بررسی تراکنش‌های ردشده کارت، زمان‌بندی آزادسازی مبالغ معلق و تطبیق پرداخت‌های Stripe' },
      { name: 'Chapter V — Safi TopUp, eSIM & Digital Gift Card Support', nameFa: 'فصل پنجم — پشتیبانی شارژ بین‌المللی، eSIM و گیفت کارت', ref: 'EU Digital Content Dir.', focus: 'Failed recharge reversal rules, eSIM activation guidance, and secure in-app voucher delivery', focusFa: 'قوانین بازگشت وجه شارژ ناموفق، راهنمای نصب eSIM و تحویل امن کد گیفت کارت داخل اپ' },
      { name: 'Chapter VI — Formal Complaints & Escalation Governance', nameFa: 'فصل ششم — فرآیند رسمی شکایات و حل اختلاف', ref: 'ISO 10002 • EU ADR', focus: 'Acknowledgment SLAs, impartial review by senior specialists, and external ombudsman rights where applicable', focusFa: 'زمان‌بندی تایید دریافت شکایت، بررسی بی‌طرفانه و حقوق ارجاع قانونی' },
    ],
  },
  finance: {
    email: 'finance@safipay.net',
    badge: 'European Financial Operations & Settlement Charter',
    badgeFa: 'منشور عملیات مالی، تسویه و حسابداری اروپا',
    title: 'Finance Department',
    titleFa: 'دپارتمان مالی و تسویه (Finance)',
    subtitle: 'Operational and accounting rules governing customer fund segregation, double-entry ledger reconciliation, settlements, refunds, chargebacks, and fee transparency.',
    subtitleFa: 'قوانین عملیاتی و حسابداری حاکم بر تفکیک وجوه، تطبیق دفتر کل دوطرفه، تسویه، بازگشت وجه، دیسپیوت و شفافیت کارمزدها.',
    standards: ['PSD2 Safeguarding', 'SEPA / EPC Rules', 'IFRS / Double-Entry', 'PCI-DSS', 'EU Cross-Border Reg.'],
    contactEnabled: true,
    themes: [
      { name: 'Chapter III — Client Fund Safeguarding & Ledger Controls', nameFa: 'فصل سوم — صیانت از وجوه مشتریان و کنترل‌های دفتر کل', ref: 'PSD2 Art. 10', focus: 'Segregation of customer allocations from corporate revenue, atomic SQL guards, and zero negative balances', focusFa: 'تفکیک وجوه مشتریان از درآمد عملیاتی شرکت، کنترل‌های اتمیک SQL و جلوگیری از موجودی منفی' },
      { name: 'Chapter IV — Deposits, Withdrawals & Inter-Rail Reconciliation', nameFa: 'فصل چهارم — واریز، برداشت و تطبیق مسیرهای مالی', ref: 'SEPA • Stripe • Tatum', focus: 'Stripe webhook settlement, crypto finality crediting, Visa Direct allocations, and suspense reconciliation', focusFa: 'تسویه وب‌هوک Stripe، ثبت واریز رمزارز پس از تایید نهایی و تطبیق تراکنش‌های Visa Direct' },
      { name: 'Chapter V — Refunds, Chargebacks & Dispute Management', nameFa: 'فصل پنجم — بازگشت وجه، چارج‌بک و مدیریت اختلافات مالی', ref: 'Visa Rules • PSD2', focus: 'Merchant refund timelines, dispute investigation holds, chargeback evidence, and fee reversal rules', focusFa: 'زمان‌بندی بازگشت وجه از پذیرنده، بررسی اختلافات و قوانین مستندسازی چارج‌بک' },
      { name: 'Chapter VI — Statements, Fee Schedules & Residual Balances', nameFa: 'فصل ششم — صورت‌حساب‌ها، جدول کارمزدها و تسویه مانده حساب', ref: 'EU Payment Accounts Dir.', focus: 'Monthly statements, itemized transaction receipts, tax/invoice documentation, and account-closure settlement', focusFa: 'صورت‌حساب ماهانه، رسید تراکنش‌ها و فرآیند تسویه مانده حساب هنگام بستن اکانت' },
    ],
  },
  security: {
    email: 'security@safipay.net',
    badge: 'European Cybersecurity & Vulnerability Disclosure Charter',
    badgeFa: 'منشور امنیت سایبری اروپا و افشای مسئولانه آسیب‌پذیری',
    title: 'Security Department',
    titleFa: 'دپارتمان امنیت سایبری (Security)',
    subtitle: 'Enterprise security governance covering Strong Customer Authentication, iterated PIN hashing, brute-force lockouts, privacy shields, session control, and RFC 9116 disclosure.',
    subtitleFa: 'حاکمیت امنیت سازمانی شامل احراز هویت قوی، هش چنددوره‌ای PIN، قفل ضدحمله، سپر حریم خصوصی، مدیریت نشست‌ها و افشای آسیب‌پذیری RFC 9116.',
    standards: ['PSD2 SCA RTS', 'ISO/IEC 27001', 'NIST SP 800-63B', 'OWASP ASVS', 'RFC 9116 security.txt'],
    contactEnabled: true,
    themes: [
      { name: 'Chapter III — Authentication, Passkeys & PIN Vault Hardening', nameFa: 'فصل سوم — احراز هویت، Passkey و مقاوم‌سازی گاوصندوق PIN', ref: 'PSD2 SCA • WebAuthn', focus: '10,000-round iterated SHA-256 PIN hashing, zero plaintext PIN storage, WebAuthn Passkeys, and biometrics', focusFa: 'هش ۱۰٬۰۰۰ دوره‌ای PIN، عدم ذخیره متن ساده، Passkey و احراز هویت بیومتریک' },
      { name: 'Chapter IV — Brute-Force Protection, Auto-Lock & Privacy Shield', nameFa: 'فصل چهارم — مقابله با حمله Brute-Force، قفل خودکار و سپر حریم خصوصی', ref: 'OWASP MASVS', focus: 'Progressive PIN lockout (60s/5m/15m), configurable idle/background auto-lock, app-switcher blur, and 45s clipboard wipe', focusFa: 'قفل تصاعدی PIN، قفل خودکار پس از بی‌حرکتی، پوشاندن صفحه در App Switcher و پاک‌سازی کلیپ‌بورد' },
      { name: 'Chapter V — Device Telemetry, Session Revocation & Fraud Alerts', nameFa: 'فصل پنجم — رصد دستگاه‌ها، لغو نشست‌ها و هشدارهای امنیتی', ref: 'EBA ICT Security', focus: 'Single-session-per-device tracking, remote sign-out from other devices, and real-time login alerts', focusFa: 'ثبت هوشمند دستگاه‌ها، خروج از سایر دستگاه‌ها و هشدارهای فوری ورود جدید' },
      { name: 'Chapter VI — Incident Response & Responsible Vulnerability Disclosure', nameFa: 'فصل ششم — پاسخ به رخداد و افشای مسئولانه آسیب‌پذیری', ref: 'RFC 9116 • DORA', focus: 'Phishing takedowns, compromised-account containment, and coordinated disclosure via /.well-known/security.txt', focusFa: 'مقابله با فیشینگ، مهار فوری حساب‌های در معرض خطر و گزارش آسیب‌پذیری از طریق security.txt' },
    ],
  },
};

const EUROPEAN_SUB_CLAUSES = [
  {
    en: 'Scope & Applicability',
    fa: 'دامنه شمول و کاربرد',
    detailEn: 'Applies uniformly across SafiPay Mobile (iOS/Android), SafiPay Web, and authorized administrative workflows operated by SAFI INTERNATIONAL CAPITAL LTD.',
    detailFa: 'به‌صورت یکسان در اپلیکیشن موبایل صافی‌پی (iOS/Android)، وب‌اپ و فرآیندهای مجاز مدیریتی شرکت SAFI INTERNATIONAL CAPITAL LTD اعمال می‌شود.',
  },
  {
    en: 'Control Ownership & Accountability',
    fa: 'مالکیت کنترلی و پاسخ‌گویی',
    detailEn: 'Each operational control is assigned to an authorized department officer with dual-control review for high-impact changes.',
    detailFa: 'هر کنترل عملیاتی به مسئول مجاز دپارتمان واگذار شده و تغییرات حساس با تایید دوگانه اعمال می‌شوند.',
  },
  {
    en: 'Audit Trail & Immutability',
    fa: 'ثبت ممیزی و تغییرناپذیری سوابق',
    detailEn: 'All material state transitions generate server-timestamped, append-only audit records in PostgreSQL.',
    detailFa: 'تمامی تغییرات مهم وضعیت، با برچسب زمانی سرور در گزارش‌های ممیزی تغییرناپذیر PostgreSQL ثبت می‌شوند.',
  },
  {
    en: 'Privacy-by-Design Enforcement',
    fa: 'اجرای حریم خصوصی در طراحی (Privacy by Design)',
    detailEn: 'Sensitive identifiers, credentials, and payment secrets are masked in logs, notifications, and administrative views.',
    detailFa: 'شناسه‌های حساس، رمزها و اطلاعات پرداخت در لاگ‌ها، نوتیفیکیشن‌ها و نمای ادمین به‌صورت کامل ماسک می‌شوند.',
  },
  {
    en: 'Automated & Human Escalation Safeguards',
    fa: 'تضمین‌های ارجاع خودکار و بررسی انسانی',
    detailEn: 'Automated decisions impacting customer access remain reviewable by authorized compliance or support specialists.',
    detailFa: 'تصمیمات خودکار مؤثر بر دسترسی کاربر همواره قابل بازبینی توسط کارشناسان مجاز انطباق یا پشتیبانی هستند.',
  },
  {
    en: 'Periodic Review & Versioning',
    fa: 'بازبینی دوره‌ای و نسخه‌بندی رسمی',
    detailEn: 'This article is reviewed periodically against updated EBA, PSD3, GDPR, and UK statutory guidance.',
    detailFa: 'این ماده به‌صورت دوره‌ای بر اساس آخرین رهنمودهای EBA، PSD3، GDPR و قوانین بریتانیا بازبینی می‌شود.',
  },
  {
    en: 'Cross-Border Compliance & Sanctions Guardrail',
    fa: 'حفاظت انطباق فرامرزی و مقررات تحریمی',
    detailEn: 'Cross-border operations enforce real-time sanctions, jurisdiction, and counterparty screening.',
    detailFa: 'عملیات فرامرزی تحت پایش آنی تحریم‌ها، محدوده جغرافیایی و اعتبارسنجی طرف مقابل انجام می‌شوند.',
  },
  {
    en: 'Customer Transparency & Right to Information',
    fa: 'شفافیت کامل و حق اطلاع‌رسانی مشتری',
    detailEn: 'Customers receive clear, timely notices in their preferred supported language regarding material status changes.',
    detailFa: 'مشتریان اعلان‌های شفاف و به‌موقع را به زبان انتخابی خود درباره تغییرات مهم وضعیت دریافت می‌کنند.',
  },
  {
    en: 'Operational Resilience & Continuity',
    fa: 'تاب‌آوری عملیاتی و تداوم کسب‌وکار',
    detailEn: 'Critical queues, webhooks, and ledgers enforce idempotency, retry backoff, and non-destructive recovery.',
    detailFa: 'صف‌های حیاتی، وب‌هوک‌ها و دفتر کل دارای محافظت Idempotency، تکرار هوشمند و بازیابی غیرتخریبی هستند.',
  },
  {
    en: 'Zero Tolerance for Unverified Claims',
    fa: 'عدم ارائه ادعاهای تاییدنشده یا گمراه‌کننده',
    detailEn: 'Public and customer communications strictly reflect verified live capabilities and actual legal status.',
    detailFa: 'اطلاع‌رسانی‌های عمومی و مشتری صرفاً بازتاب‌دهنده قابلیت‌های زنده و وضعیت حقوقی واقعی هستند.',
  },
  {
    en: 'Vendor & Subprocessor Governance',
    fa: 'حاکمیت ارائه‌دهندگان ثالث و شرکای فنی',
    detailEn: 'Third-party infrastructure providers undergo security, contractual, and SLA verification prior to activation.',
    detailFa: 'ارائه‌دهندگان زیرساخت ثالث پیش از فعال‌سازی از نظر امنیت، قرارداد و سطح خدمات (SLA) بررسی می‌شوند.',
  },
  {
    en: 'Binding Governance & Non-Waiver',
    fa: 'الزام‌آور بودن مقررات و عدم اسقاط حق',
    detailEn: 'Failure to enforce any specific provision at a given time does not constitute a waiver of SafiPay’s legal or compliance rights.',
    detailFa: 'عدم اعمال موقت یک بند خاص به معنای اسقاط حقوق قانونی یا انطباقی صافی‌پی نخواهد بود.',
  },
];

export function getDepartmentCharter(slug: DepartmentSlug, lang: string): {
  spec: DepartmentSpec;
  articles: CharterArticle[];
  isRtl: boolean;
} {
  const cfg = DEPT_CONFIGS[slug];
  const isRtl = ['fa', 'ps', 'ar'].includes(lang);
  const useFa = lang === 'fa' || lang === 'ps' || lang === 'ar';

  const articles: CharterArticle[] = [];
  let num = 1;

  // Chapters I & II (24 foundational SafiPay + European Banking articles)
  for (const ch of SAFIPAY_CORE_CHAPTERS) {
    for (const art of ch.articles) {
      articles.push({
        number: num++,
        chapter: useFa ? ch.chapterTitleFa : ch.chapterTitle,
        standardRef: ch.standardRef,
        title: useFa ? art.titleFa : art.title,
        body: useFa ? art.bodyFa : art.body,
      });
    }
  }

  // Chapters III - VI (48 department-specific European standard articles -> Total = 72 Articles)
  for (const theme of cfg.themes) {
    for (let i = 0; i < 12; i++) {
      const sub = EUROPEAN_SUB_CLAUSES[i];
      articles.push({
        number: num++,
        chapter: useFa ? theme.nameFa : theme.name,
        standardRef: theme.ref,
        title: useFa
          ? `ماده ${num - 1}: ${sub.fa} در ${cfg.titleFa}`
          : `Article ${num - 1}: ${sub.en} — ${cfg.title}`,
        body: useFa
          ? `${theme.focusFa}. ${sub.detailFa}`
          : `${theme.focus}. ${sub.detailEn}`,
      });
    }
  }

  return {
    spec: {
      slug,
      email: cfg.email,
      badge: useFa ? cfg.badgeFa : cfg.badge,
      badgeFa: cfg.badgeFa,
      title: useFa ? cfg.titleFa : cfg.title,
      titleFa: cfg.titleFa,
      subtitle: useFa ? cfg.subtitleFa : cfg.subtitle,
      subtitleFa: cfg.subtitleFa,
      standards: cfg.standards,
      contactEnabled: cfg.contactEnabled,
      domainChapters: [],
    },
    articles,
    isRtl,
  };
}
