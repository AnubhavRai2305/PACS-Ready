"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { PAGE_TRANSLATIONS } from "@/lib/i18n-pages";

export default function CheckPageHeader() {
  const { lang } = useLanguage();
  const c = PAGE_TRANSLATIONS[lang].checkPage;

  return (
    <header className="space-y-3">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937]">
        {c.title}
      </h1>
      <p className="text-lg text-[#64748B]">{c.intro}</p>
      <p className="text-base text-[#1F2937] bg-[#E8F5E9] border border-[#2E7D32]/30 rounded-xl px-4 py-3">
        <strong className="text-[#1B4332]">{c.estimateLabel}</strong> {c.estimateText}
      </p>
    </header>
  );
}
