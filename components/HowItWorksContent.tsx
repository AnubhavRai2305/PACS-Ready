"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { PAGE_TRANSLATIONS } from "@/lib/i18n-pages";

export default function HowItWorksContent() {
  const { lang } = useLanguage();
  const w = PAGE_TRANSLATIONS[lang].howItWorks;

  return (
    <article className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          {w.title}
        </h1>
        <p className="text-lg text-slate-700">{w.subtitle}</p>
      </header>

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h2 className="text-2xl font-bold text-[#14532d]">{w.s1Title}</h2>
        <p className="text-slate-700">{w.s1P1}</p>
        <p className="text-slate-700">{w.s1P2}</p>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h2 className="text-2xl font-bold text-[#14532d]">{w.s2Title}</h2>
        <p className="text-slate-700">{w.s2P1}</p>
        <p className="text-slate-700">{w.s2P2}</p>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h2 className="text-2xl font-bold text-[#14532d]">{w.s3Title}</h2>
        <p className="text-slate-700">{w.s3P1}</p>
        <p className="text-slate-700">{w.s3P2}</p>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h2 className="text-2xl font-bold text-[#14532d]">{w.s4Title}</h2>
        <p className="text-slate-700">{w.s4P1}</p>
        <div className="bg-amber-50 border border-amber-300 rounded-lg p-4 space-y-2">
          <h3 className="text-base font-bold text-amber-950">
            {w.s4ExampleTitle}
          </h3>
          <p className="text-slate-800">{w.s4ExampleDesc}</p>
        </div>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="text-2xl font-bold text-[#14532d]">{w.s5Title}</h2>
        <p className="text-slate-700">{w.s5Intro}</p>
        <div className="space-y-3">
          <div className="border-l-4 border-[#14532d] pl-4 py-1">
            <h3 className="text-lg font-bold text-slate-900">{w.r1Title}</h3>
            <p className="text-slate-700">{w.r1Desc}</p>
          </div>
          <div className="border-l-4 border-amber-600 pl-4 py-1">
            <h3 className="text-lg font-bold text-slate-900">{w.r2Title}</h3>
            <p className="text-slate-700">{w.r2Desc}</p>
          </div>
          <div className="border-l-4 border-slate-600 pl-4 py-1">
            <h3 className="text-lg font-bold text-slate-900">{w.r3Title}</h3>
            <p className="text-slate-700">{w.r3Desc}</p>
          </div>
        </div>
      </section>

      <div className="pt-2">
        <Link
          href="/check"
          className="inline-flex items-center justify-center min-h-[52px] px-7 py-3 rounded-xl bg-[#14532d] text-white font-bold text-lg hover:bg-green-800 transition-colors"
        >
          {w.cta}
        </Link>
      </div>
    </article>
  );
}
