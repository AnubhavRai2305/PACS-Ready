"use client";

import { LANGUAGES, isValidLanguageCode } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageProvider";

/**
 * Accessible language switcher for English and Bihar's major languages.
 */
export default function LanguageSelector() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="flex items-center gap-2">
      <label
        htmlFor="bihar-language-select"
        className="text-sm font-semibold text-slate-800 whitespace-nowrap"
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
        className="min-h-[48px] px-3 py-2 rounded-lg border-2 border-green-900 bg-white text-green-950 font-semibold text-base cursor-pointer"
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
