'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Scale,
  ShieldCheck,
  FileText,
  Landmark,
  Briefcase,
  Mail,
  Building2,
  Globe,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useRef } from 'react';

interface LocaleCopy {
  firstName: string;
  lastName: string;
  badge: string;
  title: string;
  department: string;
  organization: string;
  missionHeading: string;
  aboutP1: string;
  quote: string;
  aboutP2: string;
  competenciesHeading: string;
  competencies: { title: string; desc: string }[];
  responsibilitiesHeading: string;
  areas: string[];
  charterHeading: string;
  charterDesc: string;
  legalCenterBtn: string;
  contactBtn: string;
  backBtn: string;
  footerLine: string;
}

const copy: Record<string, LocaleCopy> = {
  en: {
    firstName: 'FAISAL',
    lastName: 'SALEM',
    badge: 'LEGAL AFFAIRS',
    title: 'Head of Legal Affairs & Legal Counsel',
    department: 'Legal Affairs',
    organization: 'SafiPay Global Ecosystem',
    missionHeading: 'Legal Leadership & Governance',
    aboutP1:
      'Faisal Salem serves as Head of Legal Affairs and Legal Counsel at SafiPay, leading the company’s legal function and supporting its corporate governance framework across international operations.',
    quote:
      '“Strong legal governance, transparent agreements, and disciplined risk management are the foundation of sustainable international financial innovation.”',
    aboutP2:
      'His responsibilities include legal advisory, corporate agreement oversight, legal risk assessment, and supporting responsible business practices across the SafiPay ecosystem alongside the executive leadership team.',
    competenciesHeading: 'CORE LEGAL COMPETENCIES',
    competencies: [
      { title: 'Corporate Governance', desc: 'Supporting structured governance frameworks, corporate documentation, and institutional accountability.' },
      { title: 'Commercial Contracts', desc: 'Oversight and review of commercial agreements, partner frameworks, and cross-border terms.' },
      { title: 'Legal Risk Management', desc: 'Identifying, assessing, and mitigating legal exposure across digital banking operations.' },
      { title: 'Legal & Regulatory Advisory', desc: 'Providing executive legal counsel to support responsible international expansion.' },
    ],
    responsibilitiesHeading: 'AREAS OF RESPONSIBILITY',
    areas: [
      'Corporate Legal Affairs',
      'Corporate Governance',
      'Commercial Contracts',
      'Legal Advisory',
      'Legal Risk Management',
      'Regulatory Advisory Support',
      'Partnership Agreement Review',
      'Corporate Legal Documentation',
    ],
    charterHeading: 'SafiPay Legal Department',
    charterDesc: 'For official legal inquiries, corporate agreements, and institutional governance matters, contact the SafiPay Legal Affairs department.',
    legalCenterBtn: 'Legal Department Charter',
    contactBtn: 'legal@safipay.net',
    backBtn: 'Back to Leadership',
    footerLine: 'Faisal Salem • Head of Legal Affairs & Legal Counsel • SafiPay • 2026',
  },
  fa: {
    firstName: 'فیصل',
    lastName: 'سالم',
    badge: 'امور حقوقی',
    title: 'رئیس امور حقوقی و مشاور حقوقی',
    department: 'امور حقوقی',
    organization: 'اکوسیستم جهانی SafiPay',
    missionHeading: 'رهبری حقوقی و حاکمیت شرکتی',
    aboutP1:
      'فیصل سالم به‌عنوان رئیس امور حقوقی و مشاور حقوقی در SafiPay فعالیت می‌کند و هدایت بخش حقوقی شرکت و پشتیبانی از چارچوب حاکمیت شرکتی را در عملیات بین‌المللی بر عهده دارد.',
    quote:
      '«حاکمیت حقوقی مستحکم، قراردادهای شفاف و مدیریت دقیق ریسک، ستون اصلی توسعه پایدار و مسئولانه در خدمات مالی بین‌المللی است.»',
    aboutP2:
      'مسئولیت‌های او شامل مشاوره حقوقی، نظارت بر توافق‌نامه‌های شرکتی، ارزیابی ریسک حقوقی و پشتیبانی از شیوه‌های مسئولانه کسب‌وکار در سراسر اکوسیستم SafiPay در کنار تیم رهبری اجرایی است.',
    competenciesHeading: 'حوزه‌های تخصصی حقوقی',
    competencies: [
      { title: 'حاکمیت شرکتی', desc: 'پشتیبانی از چارچوب‌های ساختاریافته حاکمیت شرکتی، مستندات رسمی و پاسخ‌گویی نهادی.' },
      { title: 'قراردادهای تجاری', desc: 'نظارت و بررسی توافق‌نامه‌های تجاری، قراردادهای همکاری و شروط فرامرزی.' },
      { title: 'مدیریت ریسک حقوقی', desc: 'شناسایی، ارزیابی و کاهش ریسک‌های حقوقی در عملیات بانکداری دیجیتال.' },
      { title: 'مشاوره حقوقی و مقرراتی', desc: 'ارائه مشاوره حقوقی به مدیریت ارشد برای توسعه مسئولانه بین‌المللی.' },
    ],
    responsibilitiesHeading: 'حوزه‌های مسئولیت',
    areas: [
      'امور حقوقی شرکت',
      'حاکمیت شرکتی',
      'قراردادهای تجاری',
      'مشاوره حقوقی',
      'مدیریت ریسک حقوقی',
      'پشتیبانی مشاوره مقرراتی',
      'بررسی توافق‌نامه‌های همکاری',
      'مستندسازی حقوقی شرکت',
    ],
    charterHeading: 'دپارتمان امور حقوقی SafiPay',
    charterDesc: 'برای مکاتبات رسمی حقوقی، بررسی قراردادهای شرکتی و امور حاکمیت نهادی با دپارتمان امور حقوقی SafiPay در تماس باشید.',
    legalCenterBtn: 'منشور دپارتمان حقوقی',
    contactBtn: 'legal@safipay.net',
    backBtn: 'بازگشت به تیم رهبری',
    footerLine: 'فیصل سالم • رئیس امور حقوقی و مشاور حقوقی • SafiPay • ۲۰۲۶',
  },
  ps: {
    firstName: 'فیصل',
    lastName: 'سالم',
    badge: 'حقوقي چارې',
    title: 'د حقوقي چارو رئیس او حقوقي سلاکار',
    department: 'حقوقي چارې',
    organization: 'د SafiPay نړیوال ایکوسیستم',
    missionHeading: 'حقوقي رهبري او شرکتي حکومتولي',
    aboutP1:
      'فیصل سالم په SafiPay کې د حقوقي چارو د رئیس او حقوقي سلاکار په توګه دنده ترسره کوي او په نړیوالو عملیاتو کې د شرکت حقوقي چارې او د شرکتي حکومتولۍ چوکاټ رهبري کوي.',
    quote:
      '«قوي حقوقي حکومتولي، روڼ قراردادونه او د خطرونو منظم مدیریت د نړیوال مالي نوښت بنسټ دی.»',
    aboutP2:
      'د هغه په مسؤلیتونو کې حقوقي مشورې، د شرکتي تړونونو څارنه، د حقوقي خطرونو ارزونه او د اجرایوي مشرتابه ترڅنګ د مسؤلانه سوداګرۍ ملاتړ شامل دي.',
    competenciesHeading: 'اساسي حقوقي وړتیاوې',
    competencies: [
      { title: 'شرکتي حکومتولي', desc: 'د شرکتي حکومتولۍ چوکاټونو، رسمي اسنادو او بنسټیزې حساب ورکونې ملاتړ.' },
      { title: 'سوداګریز قراردادونه', desc: 'د سوداګریزو تړونونو، همکارۍ چوکاټونو او نړیوالو شرایطو څارنه او ارزونه.' },
      { title: 'د حقوقي خطرونو مدیریت', desc: 'په ډیجیټل بانکي عملیاتو کې د حقوقي خطرونو پیژندنه او ارزونه.' },
      { title: 'حقوقي او مقرراتي مشورې', desc: 'د مسؤلانه نړیوالې پراختیا لپاره اجرایوي مشرتابه ته حقوقي مشورې.' },
    ],
    responsibilitiesHeading: 'د مسؤلیت برخې',
    areas: [
      'شرکتي حقوقي چارې',
      'شرکتي حکومتولي',
      'سوداګریز قراردادونه',
      'حقوقي مشورې',
      'د حقوقي خطرونو مدیریت',
      'د مقرراتي مشورو ملاتړ',
      'د همکارۍ تړونونو ارزونه',
      'د شرکتي حقوقي اسنادو تنظیم',
    ],
    charterHeading: 'د SafiPay حقوقي څانګه',
    charterDesc: 'د رسمي حقوقي اړیکو، شرکتي تړونونو او بنسټیزو چارو لپاره د SafiPay له حقوقي څانګې سره اړیکه ونیسئ.',
    legalCenterBtn: 'د حقوقي څانګې منشور',
    contactBtn: 'legal@safipay.net',
    backBtn: 'رهبرۍ ته بېرته ستنېدل',
    footerLine: 'فیصل سالم • د حقوقي چارو رئیس او حقوقي سلاکار • SafiPay • ۲۰۲۶',
  },
  ar: {
    firstName: 'فيصل',
    lastName: 'سالم',
    badge: 'الشؤون القانونية',
    title: 'رئيس الشؤون القانونية والمستشار القانوني',
    department: 'الشؤون القانونية',
    organization: 'منظومة SafiPay العالمية',
    missionHeading: 'القيادة القانونية والحوكمة المؤسسية',
    aboutP1:
      'يعمل فيصل سالم رئيسًا للشؤون القانونية ومستشارًا قانونيًا في SafiPay، حيث يقود الوظيفة القانونية للشركة ويدعم إطار الحوكمة المؤسسية عبر العمليات الدولية.',
    quote:
      '«الحوكمة القانونية الراسخة والعقود الواضحة وإدارة المخاطر المنضبطة هي الأساس لتطوير مالي دولي مستدام ومسؤول.»',
    aboutP2:
      'تشمل مسؤولياته تقديم الاستشارات القانونية، والإشراف على الاتفاقيات المؤسسية، وتقييم المخاطر القانونية، ودعم الممارسات التجارية المسؤولة في جميع أنحاء منظومة SafiPay.',
    competenciesHeading: 'الكفاءات القانونية الأساسية',
    competencies: [
      { title: 'الحوكمة المؤسسية', desc: 'دعم أطر الحوكمة المنظمة والوثائق المؤسسية والمساءلة التنظيمية.' },
      { title: 'العقود التجارية', desc: 'الإشراف على الاتفاقيات التجارية ومراجعتها وأطر الشراكات الدولية.' },
      { title: 'إدارة المخاطر القانونية', desc: 'تحديد وتقييم وتخفيف المخاطر القانونية في عمليات الخدمات المصرفية الرقمية.' },
      { title: 'الاستشارات القانونية والتنظيمية', desc: 'تقديم المشورة القانونية للإدارة التنفيذية لدعم التوسع الدولي المسؤول.' },
    ],
    responsibilitiesHeading: 'مجالات المسؤولية',
    areas: [
      'الشؤون القانونية للشركة',
      'الحوكمة المؤسسية',
      'العقود التجارية',
      'الاستشارات القانونية',
      'إدارة المخاطر القانونية',
      'دعم الاستشارات التنظيمية',
      'مراجعة اتفاقيات الشراكة',
      'التوثيق القانوني المؤسسي',
    ],
    charterHeading: 'إدارة الشؤون القانونية في SafiPay',
    charterDesc: 'للاستفسارات القانونية الرسمية والاتفاقيات المؤسسية وشؤون الحوكمة، يرجى التواصل مع إدارة الشؤون القانونية في SafiPay.',
    legalCenterBtn: 'ميثاق الإدارة القانونية',
    contactBtn: 'legal@safipay.net',
    backBtn: 'العودة إلى القيادة',
    footerLine: 'فيصل سالم • رئيس الشؤون القانونية والمستشار القانوني • SafiPay • ٢٠٢٦',
  },
  de: {
    firstName: 'FAISAL',
    lastName: 'SALEM',
    badge: 'RECHTSABTEILUNG',
    title: 'Leiter der Rechtsabteilung und Rechtsberater',
    department: 'Rechtsabteilung',
    organization: 'SafiPay Globales Ökosystem',
    missionHeading: 'Rechtliche Führung & Governance',
    aboutP1:
      'Faisal Salem leitet bei SafiPay die Rechtsabteilung und ist als Rechtsberater tätig. Er führt die Rechtsfunktion des Unternehmens und unterstützt das Corporate-Governance-Rahmenwerk.',
    quote:
      '„Starke rechtliche Governance, transparente Verträge und diszipliniertes Risikomanagement sind das Fundament für nachhaltige internationale Finanzinnovation.“',
    aboutP2:
      'Zu seinen Aufgaben gehören Rechtsberatung, Überwachung von Unternehmensverträgen, Bewertung rechtlicher Risiken und die Unterstützung verantwortungsvoller Geschäftspraktiken im gesamten SafiPay-Ökosystem.',
    competenciesHeading: 'RECHTLICHE KERNKOMPETENZEN',
    competencies: [
      { title: 'Corporate Governance', desc: 'Unterstützung strukturierter Governance-Rahmenwerke, Dokumentation und Verantwortlichkeit.' },
      { title: 'Handelsverträge', desc: 'Prüfung und Begleitung von Handels- und Partnerschaftsverträgen.' },
      { title: 'Rechtliches Risikomanagement', desc: 'Identifikation, Bewertung und Steuerung rechtlicher Risiken im digitalen Banking.' },
      { title: 'Rechts- & Regulierungsberatung', desc: 'Strategische Rechtsberatung für eine verantwortungsvolle internationale Expansion.' },
    ],
    responsibilitiesHeading: 'VERANTWORTUNGSBEREICHE',
    areas: [
      'Unternehmensrecht',
      'Corporate Governance',
      'Handelsverträge',
      'Rechtsberatung',
      'Rechtliches Risikomanagement',
      'Regulatorische Beratung',
      'Prüfung von Partnerschaftsverträgen',
      'Unternehmensrechtliche Dokumentation',
    ],
    charterHeading: 'SafiPay Rechtsabteilung',
    charterDesc: 'Für offizielle rechtliche Anfragen, Unternehmensverträge und Governance-Themen wenden Sie sich bitte an die Rechtsabteilung von SafiPay.',
    legalCenterBtn: 'Charta der Rechtsabteilung',
    contactBtn: 'legal@safipay.net',
    backBtn: 'Zurück zum Führungsteam',
    footerLine: 'Faisal Salem • Leiter der Rechtsabteilung und Rechtsberater • SafiPay • 2026',
  },
  fr: {
    firstName: 'FAISAL',
    lastName: 'SALEM',
    badge: 'AFFAIRES JURIDIQUES',
    title: 'Directeur des affaires juridiques et conseiller juridique',
    department: 'Affaires juridiques',
    organization: 'Écosystème mondial SafiPay',
    missionHeading: 'Direction juridique & gouvernance',
    aboutP1:
      'Faisal Salem dirige les affaires juridiques et exerce en tant que conseiller juridique chez SafiPay, pilotant la fonction juridique et soutenant le cadre de gouvernance d’entreprise.',
    quote:
      '« Une gouvernance juridique solide, des accords transparents et une gestion rigoureuse des risques sont les piliers d’une innovation financière internationale durable. »',
    aboutP2:
      'Ses responsabilités incluent le conseil juridique, la supervision des contrats d’entreprise, l’évaluation des risques juridiques et le soutien aux pratiques responsables au sein de l’écosystème SafiPay.',
    competenciesHeading: 'COMPÉTENCES JURIDIQUES CLÉS',
    competencies: [
      { title: 'Gouvernance d’entreprise', desc: 'Soutien aux cadres de gouvernance structurés, à la documentation et à la responsabilité.' },
      { title: 'Contrats commerciaux', desc: 'Supervision et examen des accords commerciaux et cadres de partenariat.' },
      { title: 'Gestion des risques juridiques', desc: 'Identification et atténuation des risques juridiques dans la banque numérique.' },
      { title: 'Conseil juridique & réglementaire', desc: 'Accompagnement juridique de la direction pour une expansion internationale responsable.' },
    ],
    responsibilitiesHeading: 'DOMAINES DE RESPONSABILITÉ',
    areas: [
      'Droit des sociétés',
      'Gouvernance d’entreprise',
      'Contrats commerciaux',
      'Conseil juridique',
      'Gestion des risques juridiques',
      'Soutien en conseil réglementaire',
      'Examen des accords de partenariat',
      'Documentation juridique d’entreprise',
    ],
    charterHeading: 'Département juridique SafiPay',
    charterDesc: 'Pour toute demande juridique officielle, contrat d’entreprise ou question de gouvernance, contactez le département juridique de SafiPay.',
    legalCenterBtn: 'Charte du département juridique',
    contactBtn: 'legal@safipay.net',
    backBtn: 'Retour à la direction',
    footerLine: 'Faisal Salem • Directeur des affaires juridiques et conseiller juridique • SafiPay • 2026',
  },
  tr: {
    firstName: 'FAISAL',
    lastName: 'SALEM',
    badge: 'HUKUK İŞLERİ',
    title: 'Hukuk İşleri Direktörü ve Hukuk Danışmanı',
    department: 'Hukuk İşleri',
    organization: 'SafiPay Küresel Ekosistemi',
    missionHeading: 'Hukuk Liderliği ve Kurumsal Yönetim',
    aboutP1:
      'Faisal Salem, SafiPay’de Hukuk İşleri Direktörü ve Hukuk Danışmanı olarak görev yapmakta, şirketin hukuk fonksiyonuna liderlik etmekte ve kurumsal yönetim çerçevesini desteklemektedir.',
    quote:
      '“Güçlü hukuki yönetişim, şeffaf sözleşmeler ve disiplinli risk yönetimi, sürdürülebilir uluslararası finansal inovasyonun temelidir.”',
    aboutP2:
      'Sorumlulukları arasında hukuki danışmanlık, kurumsal sözleşme gözetimi, hukuki risk değerlendirmesi ve SafiPay ekosisteminde sorumlu iş uygulamalarının desteklenmesi yer alır.',
    competenciesHeading: 'TEMEL HUKUKİ YETKİNLİKLER',
    competencies: [
      { title: 'Kurumsal Yönetim', desc: 'Yapılandırılmış yönetişim çerçeveleri, kurumsal dokümantasyon ve hesap verebilirlik desteği.' },
      { title: 'Ticari Sözleşmeler', desc: 'Ticari anlaşmaların ve iş ortaklığı çerçevelerinin incelenmesi ve gözetimi.' },
      { title: 'Hukuki Risk Yönetimi', desc: 'Dijital bankacılık operasyonlarında hukuki risklerin tespiti ve azaltılması.' },
      { title: 'Hukuki ve Düzenleyici Danışmanlık', desc: 'Sorumlu uluslararası büyüme için üst yönetime hukuki danışmanlık.' },
    ],
    responsibilitiesHeading: 'SORUMLULUK ALANLARI',
    areas: [
      'Kurumsal Hukuk İşleri',
      'Kurumsal Yönetim',
      'Ticari Sözleşmeler',
      'Hukuki Danışmanlık',
      'Hukuki Risk Yönetimi',
      'Düzenleyici Danışmanlık Desteği',
      'İş Ortaklığı Anlaşmalarının İncelenmesi',
      'Kurumsal Hukuk Dokümantasyonu',
    ],
    charterHeading: 'SafiPay Hukuk İşleri Departmanı',
    charterDesc: 'Resmi hukuki talepler, kurumsal sözleşmeler ve yönetişim konuları için SafiPay Hukuk İşleri departmanı ile iletişime geçin.',
    legalCenterBtn: 'Hukuk Departmanı Tüzüğü',
    contactBtn: 'legal@safipay.net',
    backBtn: 'Yönetim Ekibine Dön',
    footerLine: 'Faisal Salem • Hukuk İşleri Direktörü ve Hukuk Danışmanı • SafiPay • 2026',
  },
  ru: {
    firstName: 'ФЕЙСАЛ',
    lastName: 'САЛЕМ',
    badge: 'ЮРИДИЧЕСКИЙ ОТДЕЛ',
    title: 'Руководитель юридического отдела и юридический консультант',
    department: 'Юридический отдел',
    organization: 'Глобальная экосистема SafiPay',
    missionHeading: 'Правовое руководство и управление',
    aboutP1:
      'Фейсал Салем занимает должность руководителя юридического отдела и юридического консультанта в SafiPay, возглавляя юридическое направление компании и поддерживая систему корпоративного управления.',
    quote:
      '«Надёжное правовое управление, прозрачные соглашения и дисциплинированная оценка рисков — основа устойчивых международных финансовых инноваций.»',
    aboutP2:
      'В круг его обязанностей входят юридические консультации, контроль корпоративных договоров, оценка правовых рисков и поддержка ответственной деловой практики в экосистеме SafiPay.',
    competenciesHeading: 'КЛЮЧЕВЫЕ ПРАВОВЫЕ КОМПЕТЕНЦИИ',
    competencies: [
      { title: 'Корпоративное управление', desc: 'Поддержка структурированных стандартов корпоративного управления и документации.' },
      { title: 'Коммерческие договоры', desc: 'Экспертиза и сопровождение коммерческих и партнёрских соглашений.' },
      { title: 'Управление правовыми рисками', desc: 'Выявление, оценка и снижение правовых рисков в цифровом банкинге.' },
      { title: 'Правовой и регуляторный консалтинг', desc: 'Юридическая поддержка руководства при международном развитии.' },
    ],
    responsibilitiesHeading: 'ОБЛАСТИ ОТВЕТСТВЕННОСТИ',
    areas: [
      'Корпоративные юридические вопросы',
      'Корпоративное управление',
      'Коммерческие договоры',
      'Юридические консультации',
      'Управление правовыми рисками',
      'Регуляторная консультационная поддержка',
      'Проверка партнёрских соглашений',
      'Корпоративная правовая документация',
    ],
    charterHeading: 'Юридический отдел SafiPay',
    charterDesc: 'По официальным юридическим вопросам, корпоративным договорам и вопросам управления обращайтесь в юридический отдел SafiPay.',
    legalCenterBtn: 'Устав юридического отдела',
    contactBtn: 'legal@safipay.net',
    backBtn: 'Вернуться к руководству',
    footerLine: 'Фейсал Салем • Руководитель юридического отдела и юрисконсульт • SafiPay • 2026',
  },
};

const COMPETENCY_ICONS = [Landmark, FileText, ShieldCheck, Scale];

export default function FaisalSalemProfile({ locale }: { locale: string }) {
  const t = copy[locale] || copy.en;
  const isRtl = ['fa', 'ps', 'ar'].includes(locale);
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  const rotateX = useTransform(springY, [-0.5, 0.5], ['12deg', '-12deg']);
  const rotateY = useTransform(springX, [-0.5, 0.5], ['-12deg', '12deg']);
  const moveX = useTransform(springX, [-0.5, 0.5], [-30, 30]);
  const moveY = useTransform(springY, [-0.5, 0.5], [-30, 30]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      onMouseMove={handleMouseMove}
      className="min-h-screen bg-[#020202] text-white pb-20 font-sans overflow-x-hidden selection:bg-violet-600 selection:text-white"
    >
      {/* Background Ambient FX */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-violet-600/12 blur-[140px] rounded-full" />
        <div className="absolute bottom-[-5%] left-[-5%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10">
        {/* --- HERO SECTION --- */}
        <section ref={containerRef} className="relative pt-36 pb-20 flex flex-col items-center">
          <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="relative">
            <div className="relative w-64 h-64 md:w-80 md:h-80 z-10">
              <div className="absolute inset-0 bg-violet-500/30 blur-[100px] rounded-full opacity-50" />
              <div className="relative h-full w-full rounded-[4rem] overflow-hidden border-2 border-violet-500/35 p-2 bg-[#050505]">
                <Image
                  src="/faisal-salem.webp"
                  alt={`${t.firstName} ${t.lastName}`}
                  fill
                  className="object-cover rounded-[3.5rem]"
                  priority
                  sizes="(max-width: 768px) 256px, 320px"
                />
              </div>
            </div>

            <motion.div
              style={{ x: moveX, y: moveY, translateZ: 120, rotateZ: '10deg', transformStyle: 'preserve-3d' }}
              className="absolute z-20 -left-6 bottom-6 p-4 bg-white/5 backdrop-blur-xl border border-violet-400/20 rounded-2xl shadow-2xl text-violet-400"
            >
              <Scale size={30} />
            </motion.div>

            <motion.div
              style={{ x: moveY, y: moveX, translateZ: 180 }}
              className="absolute -right-10 md:-right-16 top-10 z-20"
            >
              <div className="bg-violet-600 text-white px-5 py-3 rounded-3xl shadow-2xl font-black italic tracking-widest uppercase text-xs md:text-sm">
                {t.badge}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mt-12 px-6 max-w-5xl"
          >
            <h1 className="text-5xl sm:text-7xl md:text-9xl font-black italic tracking-tighter text-white uppercase leading-none">
              {t.firstName} <span className="text-violet-400">{t.lastName}</span>
            </h1>
            <p className="text-violet-300 font-bold tracking-[0.25em] md:tracking-[0.35em] text-base md:text-xl mt-5 uppercase text-pretty">
              {t.title}
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <a
                href="mailto:legal@safipay.net"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-violet-600/20 border border-violet-500/40 text-violet-200 hover:bg-violet-600 hover:text-white transition-all duration-300 font-bold text-sm shadow-xl backdrop-blur-md"
              >
                <Mail size={18} />
                <span>{t.contactBtn}</span>
              </a>
              <Link
                href={`/${locale}/legal`}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-gray-300 hover:border-violet-500/50 hover:text-white transition-all duration-300 font-bold text-sm shadow-xl backdrop-blur-md"
              >
                <BookOpen size={18} />
                <span>{t.legalCenterBtn}</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="flex flex-wrap justify-center gap-6 mt-10 text-gray-400 text-sm">
              <span className="flex items-center gap-2">
                <Building2 size={16} className="text-violet-400" /> {t.organization}
              </span>
              <span className="flex items-center gap-2">
                <Briefcase size={16} className="text-violet-400" /> {t.department}
              </span>
              <span className="flex items-center gap-2">
                <Globe size={16} className="text-violet-400" /> International Governance
              </span>
            </div>
          </motion.div>
        </section>

        {/* --- EXECUTIVE MISSION & BIOGRAPHY --- */}
        <section className="py-16 container mx-auto max-w-5xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#080808] border border-white/5 p-8 md:p-16 rounded-[3rem] md:rounded-[4rem] shadow-2xl"
          >
            <h2
              className={`text-3xl md:text-4xl font-black mb-10 uppercase italic ${
                isRtl ? 'border-r-8 pr-6' : 'border-l-8 pl-6'
              } border-violet-600`}
            >
              {t.missionHeading}
            </h2>
            <div className="space-y-8 text-gray-300 text-lg md:text-xl leading-[2.1] font-light">
              <p>{t.aboutP1}</p>
              <div
                className={`bg-violet-600/10 p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] italic ${
                  isRtl ? 'border-r-8' : 'border-l-8'
                } border-violet-600 text-violet-100`}
              >
                {t.quote}
              </div>
              <p>{t.aboutP2}</p>
            </div>
          </motion.div>
        </section>

        {/* --- CORE LEGAL COMPETENCIES --- */}
        <section className="py-20 bg-violet-600/[0.02]">
          <div className="container mx-auto max-w-6xl px-6">
            <h2 className="text-center text-3xl md:text-4xl font-black mb-16 italic uppercase">
              {t.competenciesHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {t.competencies.map((comp, idx) => {
                const Icon = COMPETENCY_ICONS[idx % COMPETENCY_ICONS.length];
                return (
                  <div
                    key={comp.title}
                    className="p-8 bg-black border border-white/5 rounded-[3rem] hover:border-violet-500/40 transition-all group"
                  >
                    <Icon className="text-violet-400 mb-6 group-hover:scale-110 transition-transform" size={40} />
                    <h3 className="text-xl font-bold mb-4 text-white">{comp.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{comp.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* --- AREAS OF RESPONSIBILITY --- */}
        <section className="py-16 container mx-auto max-w-5xl px-6">
          <div className="bg-[#080808] border border-white/5 p-8 md:p-14 rounded-[3rem] md:rounded-[4rem]">
            <h2 className="text-2xl md:text-3xl font-black mb-8 italic uppercase text-center">
              {t.responsibilitiesHeading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.areas.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-violet-500/40 p-4 transition-colors"
                >
                  <CheckCircle2 size={18} className="text-violet-400 shrink-0" />
                  <span className="text-gray-200 font-medium text-sm md:text-base">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- LEGAL DEPARTMENT CALLOUT --- */}
        <section className="py-16 container mx-auto max-w-4xl px-6 text-center">
          <div className="bg-gradient-to-br from-violet-600/20 to-transparent p-10 md:p-12 rounded-[3rem] md:rounded-[4rem] border border-violet-500/25 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <Scale size={140} />
            </div>
            <Scale className="text-violet-400 mx-auto mb-6" size={52} />
            <h2 className="text-2xl md:text-3xl font-black mb-4 italic uppercase">{t.charterHeading}</h2>
            <p className="text-gray-300 max-w-xl mx-auto mb-8 leading-relaxed">{t.charterDesc}</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="mailto:legal@safipay.net"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-violet-600 text-white font-bold text-sm hover:bg-violet-500 transition-colors"
              >
                <Mail size={16} />
                <span>{t.contactBtn}</span>
              </a>
              <Link
                href={`/${locale}/about`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/5 border border-white/15 text-gray-200 hover:border-violet-400/50 hover:text-white font-bold text-sm transition-colors"
              >
                <BackArrow size={16} />
                <span>{t.backBtn}</span>
              </Link>
            </div>
          </div>
        </section>

        <footer className="py-12 text-center">
          <p className="opacity-40 text-[10px] tracking-[0.4em] uppercase font-black px-4">{t.footerLine}</p>
        </footer>
      </div>
    </div>
  );
}
