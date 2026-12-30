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
  GraduationCap,
  Award,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useRef } from 'react';

interface LocaleCopy {
  firstName: string;
  lastName: string;
  badge: string;
  subtitle: string;
  department: string;
  organization: string;
  aboutHeading: string;
  aboutP1: string;
  aboutP2: string;
  quote: string;
  aboutP3: string;
  competenciesHeading: string;
  competencies: { title: string; desc: string }[];
  experienceHeading: string;
  experiences: { role: string; org: string; desc: string }[];
  educationHeading: string;
  educations: { degree: string; field: string; desc: string }[];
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
    badge: 'HEAD OF LEGAL AFFAIRS',
    subtitle: 'SafiPay Head of Legal Affairs & Legal Counsel | Master in Law & Political Science',
    department: 'Legal Affairs',
    organization: 'SafiPay Global Ecosystem',
    aboutHeading: 'Executive Legal Profile',
    aboutP1:
      'Faisal Salem serves as Head of Legal Affairs and Legal Counsel at SafiPay, leading the company’s legal function and supporting its corporate governance framework across international operations.',
    aboutP2:
      'He holds a Master’s degree in Law and Political Science, providing a strong academic and institutional foundation in legal frameworks, corporate governance, commercial agreements, and international regulatory policy.',
    quote:
      '“Strong legal governance, transparent agreements, and disciplined risk management are the foundation of sustainable international financial innovation.”',
    aboutP3:
      'Working alongside the executive leadership team, his responsibilities include legal advisory, corporate agreement oversight, legal risk assessment, and supporting responsible business practices across the SafiPay ecosystem.',
    competenciesHeading: 'Core Legal Competencies',
    competencies: [
      { title: 'Corporate Governance', desc: 'Structured governance frameworks, corporate legal documentation, and institutional accountability across jurisdictions.' },
      { title: 'Commercial Contracts', desc: 'Oversight and review of commercial agreements, partnership frameworks, and cross-border terms.' },
      { title: 'Legal Risk Management', desc: 'Identifying, assessing, and mitigating legal exposure across digital banking and fintech operations.' },
      { title: 'Legal & Regulatory Advisory', desc: 'Executive legal counsel supporting responsible international expansion and institutional alignment.' },
    ],
    experienceHeading: 'Legal Leadership',
    experiences: [
      {
        role: 'Head of Legal Affairs & Legal Counsel',
        org: 'SafiPay Global Ecosystem',
        desc: 'Leading the corporate legal function, overseeing commercial contracts, corporate governance, and legal risk assessment.',
      },
      {
        role: 'Corporate & Partnership Agreement Oversight',
        org: 'SafiPay Legal Affairs Department',
        desc: 'Reviewing strategic partnership agreements, corporate legal documentation, and regulatory advisory frameworks.',
      },
    ],
    educationHeading: 'Education',
    educations: [
      {
        degree: 'Master’s Degree in Law and Political Science',
        field: 'Law & Political Science',
        desc: 'Advanced graduate specialization in legal theory, public policy, institutional governance, and international frameworks.',
      },
      {
        degree: 'Corporate Governance & Commercial Law Focus',
        field: 'Legal Advisory & Risk Management',
        desc: 'Focused on cross-border commercial contracting, corporate legal documentation, and institutional risk oversight.',
      },
    ],
    responsibilitiesHeading: 'Areas of Responsibility & Legal Mandate',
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
    badge: 'رئیس امور حقوقی',
    subtitle: 'رئیس امور حقوقی و مشاور حقوقی SafiPay | ماستری حقوق و علوم سیاسی',
    department: 'امور حقوقی',
    organization: 'اکوسیستم جهانی SafiPay',
    aboutHeading: 'درباره رئیس امور حقوقی',
    aboutP1:
      'فیصل سالم به‌عنوان رئیس امور حقوقی و مشاور حقوقی در SafiPay فعالیت می‌کند و هدایت بخش حقوقی شرکت و پشتیبانی از چارچوب حاکمیت شرکتی را در عملیات بین‌المللی بر عهده دارد.',
    aboutP2:
      'ایشان دارای مدرک ماستری (کارشناسی ارشد) در رشته حقوق و علوم سیاسی است که پشتوانه علمی و نهادی مستحکمی در حوزه‌های حاکمیت شرکتی، قراردادهای تجاری، سیاست‌گذاری و چارچوب‌های حقوقی بین‌المللی فراهم می‌سازد.',
    quote:
      '«حاکمیت حقوقی مستحکم، قراردادهای شفاف و مدیریت دقیق ریسک، ستون اصلی توسعه پایدار و مسئولانه در خدمات مالی بین‌المللی است.»',
    aboutP3:
      'در کنار تیم رهبری اجرایی، مسئولیت‌های او شامل مشاوره حقوقی، نظارت بر توافق‌نامه‌های شرکتی، ارزیابی ریسک حقوقی و پشتیبانی از شیوه‌های مسئولانه کسب‌وکار در سراسر اکوسیستم SafiPay است.',
    competenciesHeading: 'حوزه‌های تخصصی حقوقی',
    competencies: [
      { title: 'حاکمیت شرکتی', desc: 'پشتیبانی از چارچوب‌های ساختاریافته حاکمیت شرکتی، مستندات رسمی و پاسخ‌گویی نهادی.' },
      { title: 'قراردادهای تجاری', desc: 'نظارت و بررسی توافق‌نامه‌های تجاری، قراردادهای همکاری و شروط فرامرزی.' },
      { title: 'مدیریت ریسک حقوقی', desc: 'شناسایی، ارزیابی و کاهش ریسک‌های حقوقی در عملیات بانکداری دیجیتال.' },
      { title: 'مشاوره حقوقی و مقرراتی', desc: 'ارائه مشاوره حقوقی به مدیریت ارشد برای توسعه مسئولانه بین‌المللی.' },
    ],
    experienceHeading: 'سوابق و رهبری حقوقی',
    experiences: [
      {
        role: 'رئیس امور حقوقی و مشاور حقوقی',
        org: 'اکوسیستم جهانی SafiPay',
        desc: 'هدایت بخش حقوقی شرکت، نظارت بر قراردادهای تجاری، حاکمیت شرکتی و ارزیابی ریسک حقوقی.',
      },
      {
        role: 'نظارت بر توافق‌نامه‌های شرکتی و همکاری',
        org: 'دپارتمان امور حقوقی SafiPay',
        desc: 'بررسی توافق‌نامه‌های شراکت استراتژیک، مستندسازی حقوقی شرکت و پشتیبانی مشاوره مقرراتی.',
      },
    ],
    educationHeading: 'تحصیلات',
    educations: [
      {
        degree: 'ماستری (کارشناسی ارشد) حقوق و علوم سیاسی',
        field: 'حقوق و علوم سیاسی',
        desc: 'تحصیلات تخصصی تکمیلی در مبانی حقوق، سیاست‌گذاری عمومی، حاکمیت نهادی و چارچوب‌های بین‌المللی.',
      },
      {
        degree: 'تمرکز بر حاکمیت شرکتی و حقوق تجارت',
        field: 'مشاوره حقوقی و مدیریت ریسک',
        desc: 'متمرکز بر قراردادهای تجاری فرامرزی، مستندسازی حقوقی شرکت و نظارت بر ریسک نهادی.',
      },
    ],
    responsibilitiesHeading: 'حوزه‌های مسئولیت و مأموریت حقوقی',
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
    badge: 'د حقوقي چارو رئیس',
    subtitle: 'د SafiPay د حقوقي چارو رئیس او حقوقي سلاکار | په حقوقو او سیاسي علومو کې ماسټري',
    department: 'حقوقي چارې',
    organization: 'د SafiPay نړیوال ایکوسیستم',
    aboutHeading: 'د حقوقي مشر پېژندنه',
    aboutP1:
      'فیصل سالم په SafiPay کې د حقوقي چارو د رئیس او حقوقي سلاکار په توګه دنده ترسره کوي او په نړیوالو عملیاتو کې د شرکت حقوقي چارې او د شرکتي حکومتولۍ چوکاټ رهبري کوي.',
    aboutP2:
      'هغه په حقوقو او سیاسي علومو کې د ماسټرۍ سند لري، چې په حقوقي چوکاټونو، شرکتي حکومتولۍ، سوداګریزو تړونونو او نړیوالو پالیسیو کې قوي علمي او بنسټیز بنسټ برابروي.',
    quote:
      '«قوي حقوقي حکومتولي، روڼ قراردادونه او د خطرونو منظم مدیریت د نړیوال مالي نوښت بنسټ دی.»',
    aboutP3:
      'د اجرایوي مشرتابه ترڅنګ د هغه په مسؤلیتونو کې حقوقي مشورې، د شرکتي تړونونو څارنه، د حقوقي خطرونو ارزونه او د مسؤلانه سوداګرۍ ملاتړ شامل دي.',
    competenciesHeading: 'اساسي حقوقي وړتیاوې',
    competencies: [
      { title: 'شرکتي حکومتولي', desc: 'د شرکتي حکومتولۍ چوکاټونو، رسمي اسنادو او بنسټیزې حساب ورکونې ملاتړ.' },
      { title: 'سوداګریز قراردادونه', desc: 'د سوداګریزو تړونونو، همکارۍ چوکاټونو او نړیوالو شرایطو څارنه او ارزونه.' },
      { title: 'د حقوقي خطرونو مدیریت', desc: 'په ډیجیټل بانکي عملیاتو کې د حقوقي خطرونو پیژندنه او ارزونه.' },
      { title: 'حقوقي او مقرراتي مشورې', desc: 'د مسؤلانه نړیوالې پراختیا لپاره اجرایوي مشرتابه ته حقوقي مشورې.' },
    ],
    experienceHeading: 'حقوقي مشرتابه',
    experiences: [
      {
        role: 'د حقوقي چارو رئیس او حقوقي سلاکار',
        org: 'د SafiPay نړیوال ایکوسیستم',
        desc: 'د شرکت حقوقي چارو رهبري، د سوداګریزو تړونونو څارنه، شرکتي حکومتولي او د حقوقي خطرونو ارزونه.',
      },
      {
        role: 'د شرکتي او همکارۍ تړونونو څارنه',
        org: 'د SafiPay حقوقي څانګه',
        desc: 'د ستراتیژیکو همکاریو تړونونو، حقوقي اسنادو او مقرراتي مشورو ارزونه.',
      },
    ],
    educationHeading: 'زده‌کړې',
    educations: [
      {
        degree: 'په حقوقو او سیاسي علومو کې ماسټري',
        field: 'حقوق او سیاسي علوم',
        desc: 'په حقوقي اصولو، عامه پالیسۍ، بنسټیزې حکومتولۍ او نړیوالو چوکاټونو کې لوړې زده‌کړې.',
      },
      {
        degree: 'شرکتي حکومتولي او سوداګریز حقوق',
        field: 'حقوقي مشورې او د خطر مدیریت',
        desc: 'په نړیوالو سوداګریزو تړونونو، حقوقي اسنادو او بنسټیزو خطرونو څارنې تمرکز.',
      },
    ],
    responsibilitiesHeading: 'د مسؤلیت برخې او حقوقي دندې',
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
    badge: 'رئيس الشؤون القانونية',
    subtitle: 'رئيس الشؤون القانونية والمستشار القانوني في SafiPay | ماجستير في القانون والعلوم السياسية',
    department: 'الشؤون القانونية',
    organization: 'منظومة SafiPay العالمية',
    aboutHeading: 'الملف القانوني التنفيذي',
    aboutP1:
      'يعمل فيصل سالم رئيسًا للشؤون القانونية ومستشارًا قانونيًا في SafiPay، حيث يقود الوظيفة القانونية للشركة ويدعم إطار الحوكمة المؤسسية عبر العمليات الدولية.',
    aboutP2:
      'يحمل درجة الماجستير في القانون والعلوم السياسية، مما يمنحه أساسًا أكاديميًا ومؤسسيًا راسخًا في الأطر القانونية والحوكمة المؤسسية والعقود التجارية والسياسات التنظيمية الدولية.',
    quote:
      '«الحوكمة القانونية الراسخة والعقود الواضحة وإدارة المخاطر المنضبطة هي الأساس لتطوير مالي دولي مستدام ومسؤول.»',
    aboutP3:
      'بالتعاون مع فريق القيادة التنفيذية، تشمل مسؤولياته تقديم الاستشارات القانونية، والإشراف على الاتفاقيات المؤسسية، وتقييم المخاطر القانونية في منظومة SafiPay.',
    competenciesHeading: 'الكفاءات القانونية الأساسية',
    competencies: [
      { title: 'الحوكمة المؤسسية', desc: 'دعم أطر الحوكمة المنظمة والوثائق المؤسسية والمساءلة التنظيمية.' },
      { title: 'العقود التجارية', desc: 'الإشراف على الاتفاقيات التجارية ومراجعتها وأطر الشراكات الدولية.' },
      { title: 'إدارة المخاطر القانونية', desc: 'تحديد وتقييم وتخفيف المخاطر القانونية في عمليات الخدمات المصرفية الرقمية.' },
      { title: 'الاستشارات القانونية والتنظيمية', desc: 'تقديم المشورة القانونية للإدارة التنفيذية لدعم التوسع الدولي المسؤول.' },
    ],
    experienceHeading: 'القيادة القانونية',
    experiences: [
      {
        role: 'رئيس الشؤون القانونية والمستشار القانوني',
        org: 'منظومة SafiPay العالمية',
        desc: 'قيادة الوظيفة القانونية للشركة والإشراف على العقود التجارية والحوكمة المؤسسية وتقييم المخاطر القانونية.',
      },
      {
        role: 'الإشراف على الاتفاقيات المؤسسية والشراكات',
        org: 'إدارة الشؤون القانونية في SafiPay',
        desc: 'مراجعة اتفاقيات الشراكة الاستراتيجية والتوثيق القانوني المؤسسي ودعم الاستشارات التنظيمية.',
      },
    ],
    educationHeading: 'التعليم',
    educations: [
      {
        degree: 'درجة الماجستير في القانون والعلوم السياسية',
        field: 'القانون والعلوم السياسية',
        desc: 'تخصص دراسات عليا في النظرية القانونية والسياسات العامة والحوكمة المؤسسية والأطر الدولية.',
      },
      {
        degree: 'التركيز على الحوكمة المؤسسية والقانون التجاري',
        field: 'الاستشارات القانونية وإدارة المخاطر',
        desc: 'التركيز على العقود التجارية العابرة للحدود والتوثيق القانوني المؤسسي والرقابة على المخاطر.',
      },
    ],
    responsibilitiesHeading: 'مجالات المسؤولية والمهام القانونية',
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
    badge: 'LEITER DER RECHTSABTEILUNG',
    subtitle: 'Leiter der Rechtsabteilung & Rechtsberater | Master in Rechts- und Politikwissenschaften',
    department: 'Rechtsabteilung',
    organization: 'SafiPay Globales Ökosystem',
    aboutHeading: 'Rechtliches Führungsprofil',
    aboutP1:
      'Faisal Salem leitet bei SafiPay die Rechtsabteilung und ist als Rechtsberater tätig. Er führt die Rechtsfunktion des Unternehmens und unterstützt das Corporate-Governance-Rahmenwerk.',
    aboutP2:
      'Er besitzt einen Master-Abschluss in Rechts- und Politikwissenschaften, der eine fundierte akademische Basis in rechtlichen Rahmenwerken, Corporate Governance, Handelsverträgen und internationaler Ordnungspolitik bietet.',
    quote:
      '„Starke rechtliche Governance, transparente Verträge und diszipliniertes Risikomanagement sind das Fundament für nachhaltige internationale Finanzinnovation.“',
    aboutP3:
      'In Zusammenarbeit mit der Geschäftsleitung umfassen seine Aufgaben Rechtsberatung, Überwachung von Unternehmensverträgen, Bewertung rechtlicher Risiken und verantwortungsvolle Geschäftspraktiken.',
    competenciesHeading: 'Rechtliche Kernkompetenzen',
    competencies: [
      { title: 'Corporate Governance', desc: 'Unterstützung strukturierter Governance-Rahmenwerke, Dokumentation und Verantwortlichkeit.' },
      { title: 'Handelsverträge', desc: 'Prüfung und Begleitung von Handels- und Partnerschaftsverträgen.' },
      { title: 'Rechtliches Risikomanagement', desc: 'Identifikation, Bewertung und Steuerung rechtlicher Risiken im digitalen Banking.' },
      { title: 'Rechts- & Regulierungsberatung', desc: 'Strategische Rechtsberatung für eine verantwortungsvolle internationale Expansion.' },
    ],
    experienceHeading: 'Rechtliche Führung',
    experiences: [
      {
        role: 'Leiter der Rechtsabteilung & Rechtsberater',
        org: 'SafiPay Globales Ökosystem',
        desc: 'Leitung der Rechtsfunktion, Prüfung von Handelsverträgen, Corporate Governance und rechtliches Risikomanagement.',
      },
      {
        role: 'Prüfung von Unternehmens- & Partnerverträgen',
        org: 'SafiPay Rechtsabteilung',
        desc: 'Begleitung strategischer Partnerschaftsverträge, rechtliche Dokumentation und regulatorische Beratung.',
      },
    ],
    educationHeading: 'Ausbildung',
    educations: [
      {
        degree: 'Master in Rechts- und Politikwissenschaften',
        field: 'Recht & Politikwissenschaft',
        desc: 'Weiterführendes Studium in Rechtstheorie, öffentlicher Politik, institutioneller Governance und internationalen Rahmenwerken.',
      },
      {
        degree: 'Schwerpunkt Corporate Governance & Handelsrecht',
        field: 'Rechtsberatung & Risikomanagement',
        desc: 'Fokus auf grenzüberschreitende Handelsverträge, Unternehmensdokumentation und Risikoaufsicht.',
      },
    ],
    responsibilitiesHeading: 'Verantwortungsbereiche & Mandat',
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
    badge: 'DIRECTEUR JURIDIQUE',
    subtitle: 'Directeur des affaires juridiques & Conseiller juridique | Master en Droit et Sciences Politiques',
    department: 'Affaires juridiques',
    organization: 'Écosystème mondial SafiPay',
    aboutHeading: 'Profil juridique exécutif',
    aboutP1:
      'Faisal Salem dirige les affaires juridiques et exerce en tant que conseiller juridique chez SafiPay, pilotant la fonction juridique et soutenant le cadre de gouvernance d’entreprise.',
    aboutP2:
      'Titulaire d’un Master en Droit et Sciences Politiques, il dispose d’une solide formation académique en droit, gouvernance institutionnelle, contrats commerciaux et politiques réglementaires internationales.',
    quote:
      '« Une gouvernance juridique solide, des accords transparents et une gestion rigoureuse des risques sont les piliers d’une innovation financière internationale durable. »',
    aboutP3:
      'Aux côtés de la direction générale, ses responsabilités incluent le conseil juridique, la supervision des contrats d’entreprise, l’évaluation des risques juridiques et le soutien aux pratiques responsables.',
    competenciesHeading: 'Compétences juridiques clés',
    competencies: [
      { title: 'Gouvernance d’entreprise', desc: 'Soutien aux cadres de gouvernance structurés, à la documentation et à la responsabilité.' },
      { title: 'Contrats commerciaux', desc: 'Supervision et examen des accords commerciaux et cadres de partenariat.' },
      { title: 'Gestion des risques juridiques', desc: 'Identification et atténuation des risques juridiques dans la banque numérique.' },
      { title: 'Conseil juridique & réglementaire', desc: 'Accompagnement juridique de la direction pour une expansion internationale responsable.' },
    ],
    experienceHeading: 'Direction juridique',
    experiences: [
      {
        role: 'Directeur des affaires juridiques & Conseiller juridique',
        org: 'Écosystème mondial SafiPay',
        desc: 'Direction de la fonction juridique, supervision des contrats commerciaux, gouvernance et gestion des risques juridiques.',
      },
      {
        role: 'Supervision des accords corporatifs et partenariats',
        org: 'Département juridique SafiPay',
        desc: 'Examen des accords de partenariat stratégique, documentation juridique et conseil réglementaire.',
      },
    ],
    educationHeading: 'Formation',
    educations: [
      {
        degree: 'Master en Droit et Sciences Politiques',
        field: 'Droit & Sciences Politiques',
        desc: 'Formation supérieure approfondie en théorie juridique, politiques publiques, gouvernance et cadres internationaux.',
      },
      {
        degree: 'Spécialisation Gouvernance & Droit Commercial',
        field: 'Conseil juridique & Gestion des risques',
        desc: 'Accent mis sur les contrats commerciaux internationaux, la documentation d’entreprise et la maîtrise des risques.',
      },
    ],
    responsibilitiesHeading: 'Domaines de responsabilité',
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
    badge: 'HUKUK İŞLERİ DİREKTÖRÜ',
    subtitle: 'Hukuk İşleri Direktörü ve Hukuk Danışmanı | Hukuk ve Siyaset Bilimi Yüksek Lisansı',
    department: 'Hukuk İşleri',
    organization: 'SafiPay Küresel Ekosistemi',
    aboutHeading: 'Yönetici Hukuk Profili',
    aboutP1:
      'Faisal Salem, SafiPay’de Hukuk İşleri Direktörü ve Hukuk Danışmanı olarak görev yapmakta, şirketin hukuk fonksiyonuna liderlik etmekte ve kurumsal yönetim çerçevesini desteklemektedir.',
    aboutP2:
      'Hukuk ve Siyaset Bilimi alanında Yüksek Lisans (Master) derecesine sahip olup; hukuki çerçeveler, kurumsal yönetişim, ticari sözleşmeler ve uluslararası düzenleyici politikalar konusunda güçlü bir akademik temele sahiptir.',
    quote:
      '“Güçlü hukuki yönetişim, şeffaf sözleşmeler ve disiplinli risk yönetimi, sürdürülebilir uluslararası finansal inovasyonun temelidir.”',
    aboutP3:
      'Üst yönetim ekibiyle birlikte sorumlulukları arasında hukuki danışmanlık, kurumsal sözleşme gözetimi, hukuki risk değerlendirmesi ve sorumlu iş uygulamalarının desteklenmesi yer alır.',
    competenciesHeading: 'Temel Hukuki Yetkinlikler',
    competencies: [
      { title: 'Kurumsal Yönetim', desc: 'Yapılandırılmış yönetişim çerçeveleri, kurumsal dokümantasyon ve hesap verebilirlik desteği.' },
      { title: 'Ticari Sözleşmeler', desc: 'Ticari anlaşmaların ve iş ortaklığı çerçevelerinin incelenmesi ve gözetimi.' },
      { title: 'Hukuki Risk Yönetimi', desc: 'Dijital bankacılık operasyonlarında hukuki risklerin tespiti ve azaltılması.' },
      { title: 'Hukuki ve Düzenleyici Danışmanlık', desc: 'Sorumlu uluslararası büyüme için üst yönetime hukuki danışmanlık.' },
    ],
    experienceHeading: 'Hukuk Liderliği',
    experiences: [
      {
        role: 'Hukuk İşleri Direktörü ve Hukuk Danışmanı',
        org: 'SafiPay Küresel Ekosistemi',
        desc: 'Kurumsal hukuk fonksiyonuna liderlik etme, ticari sözleşmeleri, kurumsal yönetimi ve hukuki riskleri yönetme.',
      },
      {
        role: 'Kurumsal ve İş Ortaklığı Sözleşmeleri Gözetimi',
        org: 'SafiPay Hukuk İşleri Departmanı',
        desc: 'Stratejik ortaklık anlaşmalarının incelenmesi, kurumsal hukuk dokümantasyonu ve düzenleyici danışmanlık desteği.',
      },
    ],
    educationHeading: 'Eğitim',
    educations: [
      {
        degree: 'Hukuk ve Siyaset Bilimi Yüksek Lisansı (Master)',
        field: 'Hukuk ve Siyaset Bilimi',
        desc: 'Hukuk teorisi, kamu politikası, kurumsal yönetişim ve uluslararası çerçeveler üzerine ileri düzey lisansüstü uzmanlık.',
      },
      {
        degree: 'Kurumsal Yönetim ve Ticaret Hukuku Odağı',
        field: 'Hukuki Danışmanlık ve Risk Yönetimi',
        desc: 'Sınır ötesi ticari sözleşmeler, kurumsal hukuk dokümantasyonu ve kurumsal risk gözetimi.',
      },
    ],
    responsibilitiesHeading: 'Sorumluluk Alanları',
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
    badge: 'РУКОВОДИТЕЛЬ ЮРИДИЧЕСКОГО ОТДЕЛА',
    subtitle: 'Руководитель юридического отдела и юрисконсульт SafiPay | Магистр права и политологии',
    department: 'Юридический отдел',
    organization: 'Глобальная экосистема SafiPay',
    aboutHeading: 'Правовой профиль руководителя',
    aboutP1:
      'Фейсал Салем занимает должность руководителя юридического отдела и юридического консультанта в SafiPay, возглавляя юридическое направление компании и поддерживая систему корпоративного управления.',
    aboutP2:
      'Он имеет степень магистра в области права и политологии, что обеспечивает прочную академическую и институциональную базу в сфере права, корпоративного управления, коммерческих договоров и международной политики.',
    quote:
      '«Надёжное правовое управление, прозрачные соглашения и дисциплинированная оценка рисков — основа устойчивых международных финансовых инноваций.»',
    aboutP3:
      'Работая вместе с исполнительным руководством, он отвечает за юридические консультации, контроль корпоративных договоров, оценку правовых рисков и поддержку ответственной деловой практики.',
    competenciesHeading: 'Ключевые правовые компетенции',
    competencies: [
      { title: 'Корпоративное управление', desc: 'Поддержка структурированных стандартов корпоративного управления и документации.' },
      { title: 'Коммерческие договоры', desc: 'Экспертиза и сопровождение коммерческих и партнёрских соглашений.' },
      { title: 'Управление правовыми рисками', desc: 'Выявление, оценка и снижение правовых рисков в цифровом банкинге.' },
      { title: 'Правовой и регуляторный консалтинг', desc: 'Юридическая поддержка руководства при международном развитии.' },
    ],
    experienceHeading: 'Правовое руководство',
    experiences: [
      {
        role: 'Руководитель юридического отдела и юрисконсульт',
        org: 'Глобальная экосистема SafiPay',
        desc: 'Руководство юридической функцией компании, контроль коммерческих договоров, корпоративного управления и правовых рисков.',
      },
      {
        role: 'Контроль корпоративных и партнёрских соглашений',
        org: 'Юридический отдел SafiPay',
        desc: 'Проверка стратегических партнёрских соглашений, корпоративной правовой документации и регуляторное сопровождение.',
      },
    ],
    educationHeading: 'Образование',
    educations: [
      {
        degree: 'Магистр права и политологии',
        field: 'Право и политология',
        desc: 'Углублённая магистерская подготовка в области теории права, государственной политики, институционального управления и международных норм.',
      },
      {
        degree: 'Корпоративное управление и коммерческое право',
        field: 'Юридический консалтинг и управление рисками',
        desc: 'Специализация на трансграничных коммерческих контрактах, корпоративной документации и правовых рисках.',
      },
    ],
    responsibilitiesHeading: 'Области ответственности',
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
      {/* Background FX */}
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
              className="absolute -right-8 md:-right-16 top-10 z-20"
            >
              <div className="bg-violet-600 text-white px-5 py-3.5 rounded-3xl shadow-2xl font-black tracking-wider uppercase text-xs md:text-sm">
                {t.badge}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mt-12 px-6 max-w-5xl"
          >
            <h1 className="text-6xl sm:text-7xl md:text-9xl font-black italic tracking-tighter text-white uppercase leading-none">
              {t.firstName} <span className="text-violet-400">{t.lastName}</span>
            </h1>
            <p className="text-violet-300 font-bold tracking-[0.2em] md:tracking-[0.28em] text-base md:text-xl mt-5 uppercase text-pretty">
              {t.subtitle}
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
                <GraduationCap size={16} className="text-violet-400" /> Master in Law &amp; Political Science
              </span>
            </div>
          </motion.div>
        </section>

        {/* --- ABOUT SECTION --- */}
        <section className="py-20 container mx-auto max-w-5xl px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="bg-[#080808] border border-white/5 p-10 md:p-16 rounded-[4rem] shadow-2xl"
          >
            <h2
              className={`text-4xl font-black mb-10 ${
                isRtl ? 'border-r-8 pr-6' : 'border-l-8 pl-6'
              } border-violet-500`}
            >
              {t.aboutHeading}
            </h2>
            <div className="space-y-8 text-gray-300 text-xl leading-[2.3] text-justify font-light">
              <p>{t.aboutP1}</p>
              <p>{t.aboutP2}</p>
              <div
                className={`bg-violet-500/10 p-8 rounded-[2.5rem] italic ${
                  isRtl ? 'border-r-8' : 'border-l-8'
                } border-violet-500 text-violet-100`}
              >
                {t.quote}
              </div>
              <p>{t.aboutP3}</p>
            </div>
          </motion.div>
        </section>

        {/* --- COMPETENCIES GRID --- */}
        <section className="py-20 bg-violet-500/[0.02]">
          <div className="container mx-auto max-w-6xl px-6">
            <h2 className="text-center text-4xl font-black mb-20 italic">{t.competenciesHeading}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {t.competencies.map((comp, idx) => {
                const Icon = COMPETENCY_ICONS[idx % COMPETENCY_ICONS.length];
                return (
                  <div
                    key={comp.title}
                    className="p-8 bg-black border border-white/5 rounded-[3rem] hover:border-violet-500/40 transition-all group"
                  >
                    <Icon className="text-violet-400 mb-6 group-hover:scale-110 transition-transform" size={40} />
                    <h3 className="text-xl font-bold mb-4">{comp.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{comp.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* --- EXPERIENCE & EDUCATION --- */}
        <section className="py-20">
          <div className="container mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-12">
            <div className="space-y-10">
              <h2 className="text-3xl font-black flex items-center gap-4 italic">
                <Briefcase className="text-violet-400" /> {t.experienceHeading}
              </h2>
              <div
                className={`space-y-8 ${
                  isRtl ? 'border-r-2 pr-8' : 'border-l-2 pl-8'
                } border-white/10`}
              >
                {t.experiences.map((exp, i) => (
                  <div key={exp.role} className="relative">
                    <div
                      className={`absolute ${
                        isRtl ? '-right-[41px]' : '-left-[41px]'
                      } top-2 w-4 h-4 rounded-full ${i === 0 ? 'bg-violet-500' : 'bg-white/20'}`}
                    />
                    <h4 className="text-xl font-bold text-white">{exp.role}</h4>
                    <p className="text-violet-400 text-sm mb-2">{exp.org}</p>
                    <p className="text-gray-400 text-sm leading-relaxed">{exp.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-10">
              <h2 className="text-3xl font-black flex items-center gap-4 italic">
                <GraduationCap className="text-violet-400" /> {t.educationHeading}
              </h2>
              <div
                className={`space-y-8 ${
                  isRtl ? 'border-r-2 pr-8' : 'border-l-2 pl-8'
                } border-white/10`}
              >
                {t.educations.map((edu, i) => (
                  <div key={edu.degree} className="relative">
                    <div
                      className={`absolute ${
                        isRtl ? '-right-[41px]' : '-left-[41px]'
                      } top-2 w-4 h-4 rounded-full ${i === 0 ? 'bg-violet-500' : 'bg-white/20'}`}
                    />
                    <h4 className="text-xl font-bold text-white">{edu.degree}</h4>
                    <p className="text-violet-400 text-sm mb-2">{edu.field}</p>
                    <p className="text-gray-400 text-sm leading-relaxed">{edu.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --- RESPONSIBILITIES & LEGAL DEPARTMENT --- */}
        <section className="py-20 container mx-auto max-w-4xl px-6 text-center">
          <div className="bg-gradient-to-br from-violet-500/20 to-transparent p-10 md:p-12 rounded-[4rem] border border-violet-500/25">
            <Award className="text-violet-400 mx-auto mb-6" size={60} />
            <h2 className="text-3xl font-black mb-6">{t.responsibilitiesHeading}</h2>
            <ul
              className={`text-gray-300 space-y-3 text-lg ${
                isRtl ? 'text-right' : 'text-left'
              } inline-block mb-10`}
            >
              {t.areas.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <div className="pt-6 border-t border-white/10 flex flex-wrap justify-center gap-4">
              <a
                href="mailto:legal@safipay.net"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-violet-600 text-white font-bold text-sm hover:bg-violet-500 transition-colors"
              >
                <Mail size={16} />
                <span>{t.contactBtn}</span>
              </a>
              <Link
                href={`/${locale}/legal`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/5 border border-white/15 text-gray-200 hover:border-violet-400/50 hover:text-white font-bold text-sm transition-colors"
              >
                <Globe size={16} />
                <span>{t.legalCenterBtn}</span>
              </Link>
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

        <footer className="py-16 text-center">
          <p className="opacity-30 text-xs tracking-[0.4em] uppercase px-4">{t.footerLine}</p>
        </footer>
      </div>
    </div>
  );
}
