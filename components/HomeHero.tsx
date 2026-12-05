"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { PAGE_TRANSLATIONS } from "@/lib/i18n-pages";

export default function HomeHero() {
  const { lang, t } = useLanguage();

  return (
    <section className="bg-white border border-slate-200 border-t-4 border-t-[#2E7D32] rounded-2xl p-5 sm:p-8 shadow-sm space-y-5">
      <p className="inline-flex items-center gap-2 bg-[#E8F5E9] text-[#1B4332] font-semibold px-3.5 py-1 rounded-full text-sm border border-[#2E7D32]/25">
        <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#2E7D32]" />
        {t.home.badge}
      </p>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] leading-tight tracking-tight">
        {t.home.title}
      </h1>

      <p className="text-lg text-[#64748B] leading-relaxed max-w-2xl">
        {t.home.subtitle}
      </p>

      <div className="flex flex-wrap gap-3 pt-1">
        <Link
          href="/check"
          className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3 rounded-xl bg-[#2E7D32] text-white font-bold text-lg hover:bg-[#1B4332] transition-colors shadow-xs"
        >
          <span>{t.home.ctaPrimary}</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-5 h-5"
          >
            <path
              fillRule="evenodd"
              d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
              clipRule="evenodd"
            />
          </svg>
        </Link>
        <Link
          href="/how-it-works"
          className="inline-flex items-center justify-center min-h-[52px] px-6 py-3 rounded-xl border-2 border-[#2E7D32] bg-white text-[#1B4332] font-semibold text-lg hover:bg-[#E8F5E9] transition-colors"
        >
          {t.home.ctaSecondary}
        </Link>
      </div>

      <p className="text-sm text-[#64748B] pt-1">
        {PAGE_TRANSLATIONS[lang].home.noSignupNote}
      </p>
    </section>
  );
}
