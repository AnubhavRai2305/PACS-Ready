"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { PAGE_TRANSLATIONS } from "@/lib/i18n-pages";

export default function AboutContent() {
  const { lang } = useLanguage();
  const a = PAGE_TRANSLATIONS[lang].about;

  return (
    <article className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937]">
          {a.title}
        </h1>
        <p className="text-lg text-[#64748B]">{a.subtitle}</p>
      </header>

      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-3">
        <h2 className="text-2xl font-bold text-[#1B4332]">{a.limitsTitle}</h2>
        <ul className="list-disc pl-6 space-y-2 text-[#1F2937]">
          {a.limitsItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-3">
        <h2 className="text-2xl font-bold text-[#1B4332]">
          {a.unverifiedTitle}
        </h2>
        <p className="text-[#1F2937]">{a.unverifiedP1}</p>
        <p className="text-[#1F2937]">{a.unverifiedP2}</p>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-3">
        <h2 className="text-2xl font-bold text-[#1B4332]">{a.privacyTitle}</h2>
        <p className="text-[#1F2937]">{a.privacyP1}</p>
        <p className="text-[#1F2937]">{a.privacyP2}</p>
      </section>

      <section className="bg-[#E8F5E9] border border-[#2E7D32]/30 rounded-xl p-5 sm:p-6 space-y-2">
        <h2 className="text-xl font-bold text-[#1B4332]">
          {a.disclaimerTitle}
        </h2>
        <p className="text-[#1F2937]">{a.disclaimerText}</p>
      </section>

      <div className="pt-2">
        <Link
          href="/check"
          className="inline-flex items-center justify-center min-h-[52px] px-7 py-3 rounded-xl bg-[#2E7D32] text-white font-bold text-lg hover:bg-[#1B4332] transition-colors shadow-xs"
        >
          {a.cta}
        </Link>
      </div>
    </article>
  );
}
