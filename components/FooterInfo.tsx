"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { PAGE_TRANSLATIONS } from "@/lib/i18n-pages";

export default function FooterInfo() {
  const { lang } = useLanguage();
  const f = PAGE_TRANSLATIONS[lang].footer;

  return (
    <>
      <p className="text-base text-[#E8F5E9]">
        <strong>{f.estimateOnly}</strong> {f.estimateText}
      </p>
      <p className="text-sm text-[#E8F5E9]/80">{f.privacyText}</p>
    </>
  );
}
