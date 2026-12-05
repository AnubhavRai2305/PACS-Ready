"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { PAGE_TRANSLATIONS } from "@/lib/i18n-pages";

export default function CheckPageHeader() {
  const { lang } = useLanguage();
  const c = PAGE_TRANSLATIONS[lang].checkPage;

  return (
    <header className="space-y-3">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
        {c.title}
      </h1>
      <p className="text-lg text-slate-700">{c.intro}</p>
      <p className="text-base text-slate-700 bg-amber-50 border border-amber-300 rounded-xl px-4 py-3">
        <strong>{c.estimateLabel}</strong> {c.estimateText}
      </p>
    </header>
  );
}
