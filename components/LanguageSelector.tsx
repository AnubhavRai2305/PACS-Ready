"use client";

import { LANGUAGES, isValidLanguageCode } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageProvider";

/**
 * Accessible language switcher for English and Bihar's major languages.
 */
export default function LanguageSelector() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="flex items-center gap-2 max-w-full">
      <label
        htmlFor="bihar-language-select"
        className="text-sm font-semibold text-[#1F2937] whitespace-nowrap"
      >
        {t.languageLabel}:
      </label>
      <select
        id="bihar-language-select"
        value={lang}
        onChange={(e) => {
          if (isValidLanguageCode(e.target.value)) {
            setLang(e.target.value);
          }
        }}
        className="min-h-[44px] max-w-full px-3 py-2 rounded-lg border-2 border-[#2E7D32] bg-white text-[#1B4332] font-semibold text-base cursor-pointer"
      >
        {LANGUAGES.map((item) => (
          <option key={item.code} value={item.code}>
            {item.nativeName}
            {item.code !== "en" ? ` (${item.englishName})` : ""}
          </option>
        ))}
      </select>
    </div>
  );
}
