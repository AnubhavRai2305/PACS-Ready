"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { PAGE_TRANSLATIONS } from "@/lib/i18n-pages";

export default function HomeHero() {
  const { lang, t } = useLanguage();

  return (
    <section className="bg-white border-2 border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
      <p className="inline-block bg-amber-100 text-amber-950 font-semibold px-3 py-1 rounded-full text-sm border border-amber-300">
        {t.home.badge}
      </p>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
        {t.home.title}
      </h1>

      <p className="text-lg text-slate-700 leading-relaxed">
        {t.home.subtitle}
      </p>

      <div className="flex flex-wrap gap-4 pt-2">
        <Link
          href="/check"
          className="inline-flex items-center justify-center min-h-[52px] px-7 py-3 rounded-xl bg-[#14532d] text-white font-bold text-lg hover:bg-green-800 transition-colors shadow-sm"
        >
          {t.home.ctaPrimary}
        </Link>
        <Link
          href="/how-it-works"
          className="inline-flex items-center justify-center min-h-[52px] px-6 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 font-semibold text-lg hover:bg-slate-50 transition-colors"
        >
          {t.home.ctaSecondary}
        </Link>
      </div>

      <p className="text-sm text-slate-600">
        {PAGE_TRANSLATIONS[lang].home.noSignupNote}
      </p>
    </section>
  );
}
