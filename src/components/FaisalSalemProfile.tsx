import Image from 'next/image';
import Link from 'next/link';

const copy: Record<string, { title: string; department: string; about: string; responsibilities: string; home: string; areas: string[] }> = {
  en: { title: 'Head of Legal Affairs & Legal Counsel', department: 'Legal Affairs', about: 'Faisal Salem serves as Head of Legal Affairs and Legal Counsel at SafiPay, leading the company’s legal function and supporting its corporate governance framework. His work includes legal advisory, corporate agreement oversight, legal risk assessment, and support for responsible business practices across the SafiPay ecosystem.', responsibilities: 'Areas of responsibility', home: 'Back to SafiPay', areas: ['Corporate Legal Affairs', 'Corporate Governance', 'Commercial Contracts', 'Legal Advisory', 'Legal Risk Management', 'Partnership Agreement Review'] },
  fa: { title: 'رئیس امور حقوقی و مشاور حقوقی', department: 'امور حقوقی', about: 'فیصل سالم به‌عنوان رئیس امور حقوقی و مشاور حقوقی در SafiPay فعالیت می‌کند و امور حقوقی شرکت و چارچوب حاکمیت شرکتی را پشتیبانی می‌کند. حوزه‌های کاری او شامل مشاوره حقوقی، نظارت بر توافق‌نامه‌های شرکتی، ارزیابی ریسک حقوقی و پشتیبانی از شیوه‌های مسئولانه کسب‌وکار است.', responsibilities: 'حوزه‌های مسئولیت', home: 'بازگشت به SafiPay', areas: ['امور حقوقی شرکت', 'حاکمیت شرکتی', 'قراردادهای تجاری', 'مشاوره حقوقی', 'مدیریت ریسک حقوقی', 'بررسی توافق‌نامه‌های همکاری'] },
  ps: { title: 'د حقوقي چارو رئیس او حقوقي سلاکار', department: 'حقوقي چارې', about: 'فیصل سالم په SafiPay کې د حقوقي چارو د رئیس او حقوقي سلاکار په توګه دنده ترسره کوي او د شرکت حقوقي چارې او د شرکتي حکومتولۍ چوکاټ ملاتړ کوي.', responsibilities: 'د مسؤلیت برخې', home: 'SafiPay ته بېرته ستنېدل', areas: ['شرکتي حقوقي چارې', 'شرکتي حکومتولي', 'سوداګریز قراردادونه', 'حقوقي مشورې', 'د حقوقي خطرونو مدیریت', 'د همکارۍ تړونونو ارزونه'] },
  ar: { title: 'رئيس الشؤون القانونية والمستشار القانوني', department: 'الشؤون القانونية', about: 'يعمل فيصل سالم رئيسًا للشؤون القانونية ومستشارًا قانونيًا في SafiPay، ويقود الوظيفة القانونية ويدعم إطار الحوكمة المؤسسية. تشمل مجالات عمله الاستشارات القانونية ومراجعة الاتفاقيات وتقييم المخاطر القانونية ودعم الممارسات المسؤولة.', responsibilities: 'مجالات المسؤولية', home: 'العودة إلى SafiPay', areas: ['الشؤون القانونية للشركة', 'الحوكمة المؤسسية', 'العقود التجارية', 'الاستشارات القانونية', 'إدارة المخاطر القانونية', 'مراجعة اتفاقيات الشراكة'] },
  de: { title: 'Leiter der Rechtsabteilung und Rechtsberater', department: 'Rechtsabteilung', about: 'Faisal Salem leitet bei SafiPay die Rechtsabteilung und ist als Rechtsberater tätig. Er unterstützt die rechtlichen Belange des Unternehmens und dessen Corporate-Governance-Rahmen. Zu seinen Arbeitsbereichen gehören Rechtsberatung, Unternehmensverträge und die Bewertung rechtlicher Risiken.', responsibilities: 'Verantwortungsbereiche', home: 'Zurück zu SafiPay', areas: ['Unternehmensrecht', 'Corporate Governance', 'Handelsverträge', 'Rechtsberatung', 'Rechtliches Risikomanagement', 'Prüfung von Partnerschaftsverträgen'] },
  fr: { title: 'Directeur des affaires juridiques et conseiller juridique', department: 'Affaires juridiques', about: 'Faisal Salem dirige les affaires juridiques et exerce comme conseiller juridique chez SafiPay. Il soutient la fonction juridique de l’entreprise et son cadre de gouvernance. Ses domaines de travail comprennent le conseil juridique, les contrats d’entreprise et l’évaluation des risques juridiques.', responsibilities: 'Domaines de responsabilité', home: 'Retour à SafiPay', areas: ['Droit des sociétés', 'Gouvernance d’entreprise', 'Contrats commerciaux', 'Conseil juridique', 'Gestion des risques juridiques', 'Examen des accords de partenariat'] },
  tr: { title: 'Hukuk İşleri Direktörü ve Hukuk Danışmanı', department: 'Hukuk İşleri', about: 'Faisal Salem, SafiPay’de Hukuk İşleri Direktörü ve Hukuk Danışmanı olarak görev yapar. Şirketin hukuk fonksiyonuna ve kurumsal yönetim çerçevesine destek verir. Çalışma alanları arasında hukuki danışmanlık, kurumsal sözleşmeler ve hukuki risk değerlendirmesi bulunur.', responsibilities: 'Sorumluluk alanları', home: 'SafiPay’e dön', areas: ['Kurumsal hukuk işleri', 'Kurumsal yönetim', 'Ticari sözleşmeler', 'Hukuki danışmanlık', 'Hukuki risk yönetimi', 'İş ortaklığı anlaşmalarının incelenmesi'] },
  ru: { title: 'Руководитель юридического отдела и юридический консультант', department: 'Юридический отдел', about: 'Фейсал Салем возглавляет юридическое направление SafiPay и работает юридическим консультантом. Он поддерживает правовую функцию компании и систему корпоративного управления. В его рабочие направления входят юридические консультации, корпоративные договоры и оценка правовых рисков.', responsibilities: 'Области ответственности', home: 'Вернуться в SafiPay', areas: ['Корпоративные юридические вопросы', 'Корпоративное управление', 'Коммерческие договоры', 'Юридические консультации', 'Управление правовыми рисками', 'Проверка партнёрских соглашений'] },
};

export default function FaisalSalemProfile({ locale }: { locale: string }) {
  const t = copy[locale] || copy.en;
  const rtl = ['fa', 'ps', 'ar'].includes(locale);
  return <main dir={rtl ? 'rtl' : 'ltr'} className="min-h-screen bg-[#050505] text-white px-6 py-24">
    <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[minmax(280px,420px)_1fr]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-violet-400/20">
        <Image src="/faisal-salem.webp" alt={locale === 'fa' ? 'فیصل سالم' : 'Faisal Salem'} fill priority sizes="(max-width: 768px) 90vw, 420px" className="object-cover" />
      </div>
      <section>
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-violet-300">SafiPay · {t.department}</p>
        <h1 className="text-4xl font-black md:text-6xl">{locale === 'fa' ? 'فیصل سالم' : locale === 'ar' ? 'فيصل سالم' : locale === 'ru' ? 'Фейсал Салем' : 'Faisal Salem'}</h1>
        <p className="mt-5 text-xl text-violet-200">{t.title}</p>
        <a className="mt-6 inline-block text-white/70 underline decoration-violet-400 underline-offset-4" href="mailto:legal@safipay.net">legal@safipay.net</a>
        <p className="mt-9 max-w-2xl text-lg leading-8 text-white/70">{t.about}</p>
        <h2 className="mt-9 text-xl font-bold">{t.responsibilities}</h2>
        <ul className="mt-4 grid gap-3 text-white/70 sm:grid-cols-2">
          {t.areas.map((item) => <li key={item} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">{item}</li>)}
        </ul>
        <Link className="mt-10 inline-block text-sm text-violet-200 hover:text-white" href={`/${locale}/about`}>← {t.home}</Link>
      </section>
    </div>
  </main>;
}
