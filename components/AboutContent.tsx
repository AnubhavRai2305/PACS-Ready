"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { PAGE_TRANSLATIONS } from "@/lib/i18n-pages";

export default function AboutContent() {
  const { lang } = useLanguage();
  const a = PAGE_TRANSLATIONS[lang].about;

  return (
    <article className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          {a.title}
        </h1>
        <p className="text-lg text-slate-700">{a.subtitle}</p>
      </header>

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h2 className="text-2xl font-bold text-[#14532d]">
          {a.limitsTitle}
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          {a.limitsItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h2 className="text-2xl font-bold text-[#14532d]">
          {a.unverifiedTitle}
        </h2>
        <p className="text-slate-700">{a.unverifiedP1}</p>
        <p className="text-slate-700">{a.unverifiedP2}</p>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h2 className="text-2xl font-bold text-[#14532d]">
          {a.privacyTitle}
        </h2>
        <p className="text-slate-700">{a.privacyP1}</p>
        <p className="text-slate-700">{a.privacyP2}</p>
      </section>

      <section className="bg-amber-50 border-2 border-amber-300 rounded-xl p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-950">
          {a.disclaimerTitle}
        </h2>
        <p className="text-slate-800">{a.disclaimerText}</p>
      </section>

      <div className="pt-2">
        <Link
          href="/check"
          className="inline-flex items-center justify-center min-h-[52px] px-7 py-3 rounded-xl bg-[#14532d] text-white font-bold text-lg hover:bg-green-800 transition-colors"
        >
          {a.cta}
        </Link>
      </div>
    </article>
  );
}
