"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { PAGE_TRANSLATIONS } from "@/lib/i18n-pages";

export default function FaqContent() {
  const { lang } = useLanguage();
  const f = PAGE_TRANSLATIONS[lang].faq;

  return (
    <>
      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          {f.title}
        </h1>
        <p className="text-lg text-slate-700">{f.subtitle}</p>
      </header>

      <section aria-label="Questions and answers" className="space-y-4">
        {f.items.map((item) => (
          <article
            key={item.question}
            className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-2"
          >
            <h2 className="text-xl font-bold text-[#14532d]">
              {item.question}
            </h2>
            <p className="text-slate-700 text-base leading-relaxed">
              {item.answer}
            </p>
          </article>
        ))}
      </section>

      <div className="pt-2">
        <Link
          href="/check"
          className="inline-flex items-center justify-center min-h-[52px] px-7 py-3 rounded-xl bg-[#14532d] text-white font-bold text-lg hover:bg-green-800 transition-colors"
        >
          {f.cta}
        </Link>
      </div>
    </>
  );
}
