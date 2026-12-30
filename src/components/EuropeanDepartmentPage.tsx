'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Landmark,
  Mail,
  Search,
  ChevronDown,
  Scale,
  Lock,
  CheckCircle2,
  ArrowRight,
  Globe,
  FileText,
} from 'lucide-react';
import {
  getDepartmentCharter,
  type DepartmentSlug,
} from '@/data/departmentCharter';

interface Props {
  slug: DepartmentSlug;
  lang: string;
}

const ALL_DEPTS: Array<{ slug: DepartmentSlug; label: string; labelFa: string; email: string }> = [
  { slug: 'compliance', label: 'Compliance', labelFa: 'انطباق', email: 'compliance@safipay.net' },
  { slug: 'contact', label: 'Contact', labelFa: 'تماس شرکتی', email: 'contact@safipay.net' },
  { slug: 'information', label: 'Information', labelFa: 'اطلاعات', email: 'info@safipay.net' },
  { slug: 'legal', label: 'Legal', labelFa: 'حقوقی', email: 'legal@safipay.net' },
  { slug: 'communications', label: 'Communications', labelFa: 'ارتباطات خودکار', email: 'no-reply@safipay.net' },
  { slug: 'onboarding', label: 'Onboarding', labelFa: 'پذیرش', email: 'onboarding@safipay.net' },
  { slug: 'support', label: 'Support', labelFa: 'پشتیبانی', email: 'support@safipay.net' },
  { slug: 'finance', label: 'Finance', labelFa: 'مالی', email: 'finance@safipay.net' },
  { slug: 'security', label: 'Security', labelFa: 'امنیت', email: 'security@safipay.net' },
];

export default function EuropeanDepartmentPage({ slug, lang }: Props) {
  const { spec, articles, isRtl } = useMemo(
    () => getDepartmentCharter(slug, lang),
    [slug, lang]
  );

  const chapters = useMemo(
    () => Array.from(new Set(articles.map((a) => a.chapter))),
    [articles]
  );

  const [selectedChapter, setSelectedChapter] = useState<string>('ALL');
  const [query, setQuery] = useState('');
  const [expandedAll, setExpandedAll] = useState(false);
  const [openNumber, setOpenNumber] = useState<number | null>(1);

  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [referenceNumber, setReferenceNumber] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [busy, setBusy] = useState(false);
  const [refCode, setRefCode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (selectedChapter !== 'ALL' && a.chapter !== selectedChapter) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.body.toLowerCase().includes(q) ||
        a.standardRef.toLowerCase().includes(q) ||
        String(a.number) === q
      );
    });
  }, [articles, selectedChapter, query]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErrorMsg(null);
    setRefCode(null);
    try {
      const res = await fetch('/api/department-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          department: slug,
          name,
          email,
          subject,
          referenceNumber,
          message,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Unable to submit inquiry.');
      } else {
        setRefCode(data.referenceCode);
        setSubject('');
        setReferenceNumber('');
        setMessage('');
      }
    } catch {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#050505] text-zinc-100 pt-28 pb-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400">
          <Link href={`/${lang}`} className="hover:text-amber-400 transition">
            SafiPay
          </Link>
          <span>/</span>
          <Link href={`/${lang}/information`} className="hover:text-amber-400 transition">
            {isRtl ? 'مرکز دپارتمان‌ها' : 'Corporate Center'}
          </Link>
          <span>/</span>
          <span className="text-amber-400 font-semibold">{spec.title}</span>
        </nav>

        {/* European Banking Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-amber-500/25 bg-gradient-to-br from-zinc-900 via-[#0a1612] to-black p-7 sm:p-10 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-bold text-amber-300">
              <Landmark className="h-3.5 w-3.5" />
              {spec.badge}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
              <FileText className="h-3.5 w-3.5" />
              {articles.length} {isRtl ? 'ماده رسمی و استاندارد اروپا' : 'Official Articles'}
            </span>
          </div>

          <h1 className="mt-5 text-3xl sm:text-4xl font-black tracking-tight text-white">
            {spec.title}
          </h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-zinc-300">
            {spec.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/90 px-4 py-2 text-xs font-semibold text-zinc-200">
              <Mail className="h-4 w-4 text-amber-400" />
              <span className="font-mono">{spec.email}</span>
            </div>
            {spec.standards.map((st) => (
              <span
                key={st}
                className="rounded-xl border border-zinc-800 bg-black/60 px-3 py-1.5 text-[11px] font-bold text-amber-300"
              >
                {st}
              </span>
            ))}
          </div>
        </section>

        {/* Department Switcher Strip */}
        <section aria-label="All Corporate Departments" className="flex flex-wrap gap-2">
          {ALL_DEPTS.map((d) => {
            const active = d.slug === slug;
            return (
              <Link
                key={d.slug}
                href={`/${lang}/${d.slug}`}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition border ${
                  active
                    ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                    : 'border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:text-white'
                }`}
              >
                {isRtl ? d.labelFa : d.label}
              </Link>
            );
          })}
        </section>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 72-Article Charter Column */}
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative flex-1 min-w-[220px]">
                  <Search className="h-4 w-4 text-zinc-400 absolute top-3 left-3.5" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={
                      isRtl
                        ? 'جستجو در ۷۲ ماده، استانداردهای اروپا، IBAN، GDPR، کارت...'
                        : 'Search across 72 articles, PSD2, DORA, GDPR, KTAP, Tatum...'
                    }
                    className="w-full rounded-xl border border-zinc-700 bg-black/60 pl-10 pr-4 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setExpandedAll((v) => !v)}
                  className="rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-xs font-bold text-amber-300 hover:bg-amber-400/20"
                >
                  {expandedAll
                    ? isRtl
                      ? 'بستن همه مواد'
                      : 'Collapse All'
                    : isRtl
                      ? 'باز کردن همه ۷۲ ماده'
                      : 'Expand All 72 Articles'}
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedChapter('ALL')}
                  className={`rounded-lg px-3 py-1.5 text-[11px] font-bold border ${
                    selectedChapter === 'ALL'
                      ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                      : 'border-zinc-800 bg-black/40 text-zinc-400'
                  }`}
                >
                  {isRtl ? `همه فصل‌ها (${articles.length} ماده)` : `All Chapters (${articles.length})`}
                </button>
                {chapters.map((ch, idx) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setSelectedChapter(ch)}
                    className={`rounded-lg px-3 py-1.5 text-[11px] font-bold border ${
                      selectedChapter === ch
                        ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                        : 'border-zinc-800 bg-black/40 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {isRtl ? `فصل ${idx + 1}` : `Chapter ${idx + 1}`}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {filteredArticles.map((art) => {
                const isOpen = expandedAll || openNumber === art.number;
                return (
                  <article
                    key={art.number}
                    className="rounded-2xl border border-zinc-800 bg-zinc-900/50 overflow-hidden transition hover:border-zinc-700"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenNumber(isOpen && !expandedAll ? null : art.number)
                      }
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-amber-400">
                          <span>
                            {isRtl ? `ماده ${art.number}` : `Article ${art.number}`}
                          </span>
                          <span className="text-zinc-600">&bull;</span>
                          <span className="text-emerald-400">{art.standardRef}</span>
                        </div>
                        <h2 className="text-sm sm:text-base font-bold text-white">
                          {art.title}
                        </h2>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform ${
                          isOpen ? 'rotate-180 text-amber-400' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-zinc-800/80 px-5 py-4 text-xs sm:text-sm leading-relaxed text-zinc-300 bg-black/30">
                        <div className="text-[11px] font-semibold text-zinc-500 mb-2">
                          {art.chapter}
                        </div>
                        <p>{art.body}</p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right Column: Corporate Identity & Secure Contact */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-400">
                <Scale className="h-4 w-4" />
                {isRtl ? 'هویت رسمی و استاندارد اروپا' : 'Official Corporate Identity'}
              </div>
              <div className="text-xs text-zinc-300 space-y-2 leading-relaxed">
                <p>
                  <strong className="text-white">SAFI INTERNATIONAL CAPITAL LTD</strong>
                </p>
                <p>UK Company Registration: 17063286</p>
                <p>71-75 Shelton Street, Covent Garden, London WC2H 9JQ, United Kingdom</p>
              </div>
              <div className="border-t border-zinc-800 pt-3 space-y-1.5 text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  <span>PSD2 / PSD3 &amp; SCA Aligned</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  <span>5AMLD / 6AMLD &amp; FATF Controls</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  <span>EU / UK GDPR &amp; DORA Resilience</span>
                </div>
              </div>
            </div>

            {spec.contactEnabled ? (
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 space-y-4">
                <h2 className="text-base font-extrabold text-white">
                  {isRtl ? `ارسال پیام امن به ${spec.title}` : `Contact ${spec.title}`}
                </h2>
                <p className="text-xs text-zinc-400">
                  {isRtl
                    ? `پیام شما با کد پیگیری اختصاصی مستقیم به ${spec.email} ارسال می‌شود.`
                    : `Routed securely to ${spec.email} with an automated reference code.`}
                </p>
                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    type="text"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isRtl ? 'نام و نام خانوادگی' : 'Full Name'}
                    className="w-full rounded-xl border border-zinc-700 bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={isRtl ? 'ایمیل شما' : 'Your Email Address'}
                    className="w-full rounded-xl border border-zinc-700 bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                  <input
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={isRtl ? 'موضوع' : 'Subject'}
                    className="w-full rounded-xl border border-zinc-700 bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                  <input
                    value={referenceNumber}
                    onChange={(e) => setReferenceNumber(e.target.value)}
                    placeholder={isRtl ? 'شماره مرجع (اختیاری)' : 'Reference / Ticket ID (Optional)'}
                    className="w-full rounded-xl border border-zinc-700 bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={isRtl ? 'متن پیام...' : 'Detailed message...'}
                    className="w-full rounded-xl border border-zinc-700 bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                  <div className="flex items-start gap-2 text-[11px] text-zinc-400">
                    <Lock className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      {isRtl
                        ? 'هرگز رمز عبور، PIN، CVV، OTP یا تصویر مدارک هویتی را از طریق فرم عمومی ارسال نکنید.'
                        : 'Never submit passwords, PINs, CVVs, OTPs, or identity documents via public forms.'}
                    </span>
                  </div>
                  {errorMsg && (
                    <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300">
                      {errorMsg}
                    </div>
                  )}
                  {refCode && (
                    <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-300">
                      {isRtl ? 'پیام ثبت شد. کد پیگیری:' : 'Inquiry received. Reference:'}{' '}
                      <strong className="font-mono">{refCode}</strong>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-sm font-black text-black hover:bg-amber-300 transition disabled:opacity-60"
                  >
                    {busy
                      ? isRtl
                        ? 'در حال ارسال...'
                        : 'Sending...'
                      : isRtl
                        ? 'ارسال امن پیام'
                        : 'Send Secure Inquiry'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </div>
            ) : (
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 space-y-4">
                <div className="flex items-center gap-2 text-sm font-extrabold text-white">
                  <ShieldCheck className="h-5 w-5 text-amber-400" />
                  {isRtl ? 'آدرس ارسال خودکار' : 'Automated Outbound Address'}
                </div>
                <p className="text-xs leading-relaxed text-zinc-400">
                  {isRtl
                    ? 'آدرس no-reply@safipay.net صرفاً برای ارسال کدهای OTP، هشدارهای امنیتی و رسیدهای تراکنش است و پاسخ‌ها در آن خوانده نمی‌شود.'
                    : 'no-reply@safipay.net is strictly for automated OTPs, security alerts, and receipts. Replies are not monitored.'}
                </p>
                <Link
                  href={`/${lang}/support`}
                  className="inline-flex w-full items-center justify-between rounded-xl bg-amber-400 px-4 py-3 text-xs font-black text-black hover:bg-amber-300"
                >
                  <span>{isRtl ? 'ارتباط با پشتیبانی مشتریان' : 'Go to Customer Support'}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
