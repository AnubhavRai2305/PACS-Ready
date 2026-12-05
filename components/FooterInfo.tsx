"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { PAGE_TRANSLATIONS } from "@/lib/i18n-pages";

export default function FooterInfo() {
  const { lang } = useLanguage();
  const f = PAGE_TRANSLATIONS[lang].footer;

  return (
    <>
      <p className="text-base text-slate-200">
        <strong>{f.estimateOnly}</strong> {f.estimateText}
      </p>
      <p className="text-sm text-slate-300">{f.privacyText}</p>
    </>
  );
}
