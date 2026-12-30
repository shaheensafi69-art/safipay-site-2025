'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Landmark,
  Mail,
  Search,
  Scale,
  Lock,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Building2,
} from 'lucide-react';
import GlobalCurrencyGlobeBg from '@/components/GlobalCurrencyGlobeBg';
import {
  getDepartmentCharter,
  type CharterArticle,
  type DepartmentSlug,
} from '@/data/departmentCharter';

interface Props {
  slug: DepartmentSlug;
  lang: string;
}

const ALL_DEPTS: Array<{
  slug: DepartmentSlug;
  label: string;
  labelFa: string;
  email: string;
}> = [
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

  const [selectedChapter, setSelectedChapter] = useState<string>('ALL');
  const [query, setQuery] = useState('');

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

  const chapterGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const groups = new Map<string, CharterArticle[]>();

    for (const art of articles) {
      if (selectedChapter !== 'ALL' && art.chapter !== selectedChapter) continue;
      if (q) {
        const match =
          art.title.toLowerCase().includes(q) ||
          art.body.toLowerCase().includes(q) ||
          art.standardRef.toLowerCase().includes(q) ||
          String(art.number) === q;
        if (!match) continue;
      }
      const list = groups.get(art.chapter) ?? [];
      list.push(art);
      groups.set(art.chapter, list);
    }
    return Array.from(groups.entries());
  }, [articles, selectedChapter, query]);

  const allChapterNames = useMemo(
    () => Array.from(new Set(articles.map((a) => a.chapter))),
    [articles]
  );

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
      className="relative min-h-screen text-zinc-100 pt-28 pb-24 px-4 sm:px-6 lg:px-8"
    >
      {/* Live 3D Globe with Orbiting Currencies Background */}
      <GlobalCurrencyGlobeBg />

      <div className="relative z-10 mx-auto max-w-7xl space-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400">
          <Link href={`/${lang}`} className="hover:text-amber-400 transition">
            SafiPay
          </Link>
          <span>/</span>
          <Link href={`/${lang}/information`} className="hover:text-amber-400 transition">
            {isRtl ? 'مرکز دپارتمان‌های اروپا' : 'European Corporate Center'}
          </Link>
          <span>/</span>
          <span className="text-amber-400 font-semibold">{spec.title}</span>
        </nav>

        {/* Executive European Banking Masthead */}
        <section className="rounded-3xl border border-amber-500/30 bg-black/65 backdrop-blur-2xl p-7 sm:p-11 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-1.5 text-xs font-extrabold tracking-wide text-amber-300">
              <Landmark className="h-4 w-4" />
              {spec.badge}
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-emerald-300">
                <BookOpen className="h-3.5 w-3.5" />
                {articles.length} {isRtl ? 'ماده رسمی لازم‌الاجرا' : 'Binding Articles'}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-amber-200">
                <Mail className="h-3.5 w-3.5 text-amber-400" />
                {spec.email}
              </span>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                {spec.title}
              </h1>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-300 max-w-3xl">
                {spec.subtitle}
              </p>
            </div>
            <div className="lg:col-span-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs space-y-1.5 text-zinc-300">
              <div className="flex items-center gap-2 font-extrabold text-amber-300">
                <Building2 className="h-4 w-4" />
                SAFI INTERNATIONAL CAPITAL LTD
              </div>
              <div className="text-zinc-400">UK Company No. 17063286</div>
              <div className="text-zinc-400">
                71-75 Shelton Street, Covent Garden, London WC2H 9JQ
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-white/10">
            {spec.standards.map((st) => (
              <span
                key={st}
                className="rounded-lg border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-[11px] font-bold text-amber-200"
              >
                {st}
              </span>
            ))}
          </div>
        </section>

        {/* Department Switcher Bar */}
        <section
          aria-label="Corporate Departments"
          className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2"
        >
          {ALL_DEPTS.map((d) => {
            const active = d.slug === slug;
            return (
              <Link
                key={d.slug}
                href={`/${lang}/${d.slug}`}
                className={`rounded-xl px-3 py-2.5 text-center text-[11px] font-bold transition backdrop-blur-md border ${
                  active
                    ? 'border-amber-400 bg-amber-400/20 text-amber-200 shadow-[0_0_20px_rgba(245,158,11,0.2)]'
                    : 'border-white/10 bg-black/50 text-zinc-300 hover:border-amber-400/40 hover:text-white'
                }`}
              >
                {isRtl ? d.labelFa : d.label}
              </Link>
            );
          })}
        </section>

        {/* Main Regulatory Charter + Sticky Sidebar Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Sticky Chapter Index & Secure Contact */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            {/* Chapter Filter & Search */}
            <div className="rounded-2xl border border-white/10 bg-black/70 backdrop-blur-xl p-5 space-y-4">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                {isRtl ? 'فهرست فصول و جستجوی مواد' : 'Charter Index & Search'}
              </div>
              <div className="relative">
                <Search className="h-4 w-4 text-zinc-400 absolute top-3 left-3.5" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    isRtl
                      ? 'جستجو در ۷۲ ماده...'
                      : 'Filter 72 articles...'
                  }
                  className="w-full rounded-xl border border-white/15 bg-black/60 pl-10 pr-4 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedChapter('ALL')}
                  className={`w-full text-start rounded-xl px-3 py-2 text-xs font-bold transition border ${
                    selectedChapter === 'ALL'
                      ? 'border-amber-400/60 bg-amber-400/15 text-amber-200'
                      : 'border-transparent bg-white/[0.03] text-zinc-400 hover:text-white'
                  }`}
                >
                  {isRtl
                    ? `تمام فصول (${articles.length} ماده کامل)`
                    : `All Chapters (${articles.length} Full Articles)`}
                </button>
                {allChapterNames.map((ch, idx) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setSelectedChapter(ch)}
                    className={`w-full text-start rounded-xl px-3 py-2 text-xs font-semibold transition border ${
                      selectedChapter === ch
                        ? 'border-amber-400/60 bg-amber-400/15 text-amber-200'
                        : 'border-transparent bg-white/[0.02] text-zinc-400 hover:text-white'
                    }`}
                  >
                    <span className="text-amber-400 font-extrabold me-1.5">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span className="line-clamp-1">{ch}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Secure Department Contact Card */}
            {spec.contactEnabled ? (
              <div className="rounded-2xl border border-amber-500/25 bg-black/75 backdrop-blur-xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-sm font-extrabold text-white">
                  <Scale className="h-4 w-4 text-amber-400" />
                  {isRtl ? `ارسال درخواست رسمی به ${spec.title}` : `Direct Inquiry — ${spec.title}`}
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {isRtl
                    ? `پیام شما مستقیم با کد پیگیری اختصاصی به ${spec.email} ارسال می‌شود.`
                    : `Dispatched securely to ${spec.email} with an instant reference code.`}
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
                    placeholder={isRtl ? 'نام کامل' : 'Full Name'}
                    className="w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={isRtl ? 'نشانی ایمیل' : 'Email Address'}
                    className="w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                  <input
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={isRtl ? 'موضوع درخواست' : 'Subject'}
                    className="w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                  <input
                    value={referenceNumber}
                    onChange={(e) => setReferenceNumber(e.target.value)}
                    placeholder={isRtl ? 'شماره مرجع (اختیاری)' : 'Reference / Ticket ID (Optional)'}
                    className="w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={isRtl ? 'شرح کامل پیام...' : 'Detailed inquiry...'}
                    className="w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                  <div className="flex items-start gap-2 text-[11px] text-zinc-400">
                    <Lock className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      {isRtl
                        ? 'هرگز رمز عبور، PIN، CVV، OTP یا تصویر مدارک را اینجا ارسال نکنید.'
                        : 'Never submit passwords, PINs, CVVs, OTPs, or ID photos here.'}
                    </span>
                  </div>
                  {errorMsg && (
                    <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300">
                      {errorMsg}
                    </div>
                  )}
                  {refCode && (
                    <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-300">
                      {isRtl ? 'ثبت شد. کد پیگیری:' : 'Logged. Reference:'}{' '}
                      <strong className="font-mono">{refCode}</strong>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-xs font-black text-black hover:bg-amber-300 transition disabled:opacity-60"
                  >
                    {busy
                      ? isRtl
                        ? 'در حال ارسال...'
                        : 'Dispatching...'
                      : isRtl
                        ? 'ارسال ایمن پیام'
                        : 'Send Secure Inquiry'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </div>
            ) : (
              <div className="rounded-2xl border border-amber-500/25 bg-black/75 backdrop-blur-xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-sm font-extrabold text-white">
                  <ShieldCheck className="h-5 w-5 text-amber-400" />
                  {isRtl ? 'فرستنده خودکار سیستم' : 'Automated Outbound System'}
                </div>
                <p className="text-xs leading-relaxed text-zinc-400">
                  {isRtl
                    ? 'نشانی no-reply@safipay.net صرفاً برای ارسال کدهای تایید، هشدارهای امنیتی و رسیدها استفاده می‌شود و پاسخ‌ها در آن بررسی نمی‌شود.'
                    : 'no-reply@safipay.net is exclusively for automated OTPs, security alerts, and receipts. Replies are not monitored.'}
                </p>
                <Link
                  href={`/${lang}/support`}
                  className="inline-flex w-full items-center justify-between rounded-xl bg-amber-400 px-4 py-3 text-xs font-black text-black hover:bg-amber-300"
                >
                  <span>{isRtl ? 'تماس با پشتیبانی مشتریان' : 'Contact Customer Support'}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </aside>

          {/* Right Open Editorial Regulatory Articles (NO FAQ Accordions!) */}
          <div className="lg:col-span-8 space-y-10">
            {chapterGroups.map(([chapterTitle, chapterArticles]) => (
              <section
                key={chapterTitle}
                className="rounded-3xl border border-white/10 bg-black/60 backdrop-blur-xl p-6 sm:p-8 space-y-6"
              >
                <div className="border-b border-amber-500/25 pb-4 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg sm:text-xl font-black text-amber-300">
                    {chapterTitle}
                  </h2>
                  <span className="text-[11px] font-bold text-zinc-400">
                    {chapterArticles.length}{' '}
                    {isRtl ? 'ماده' : 'Articles'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {chapterArticles.map((art) => (
                    <article
                      key={art.number}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 flex flex-col justify-between gap-3 hover:border-amber-400/35 transition"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center rounded-md bg-amber-400/15 border border-amber-400/30 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-amber-300">
                            {isRtl
                              ? `ماده ${String(art.number).padStart(2, '0')}`
                              : `ART. ${String(art.number).padStart(2, '0')}`}
                          </span>
                          <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 className="h-3 w-3" />
                            {art.standardRef}
                          </span>
                        </div>
                        <h3 className="text-sm font-extrabold text-white leading-snug">
                          {art.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-zinc-300">
                          {art.body}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
