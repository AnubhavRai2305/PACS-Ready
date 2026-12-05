"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { PAGE_TRANSLATIONS } from "@/lib/i18n-pages";

export default function HowItWorksContent() {
  const { lang } = useLanguage();
  const w = PAGE_TRANSLATIONS[lang].howItWorks;

  return (
    <article className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937]">
          {w.title}
        </h1>
        <p className="text-lg text-[#64748B]">{w.subtitle}</p>
      </header>

      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-3">
        <h2 className="text-2xl font-bold text-[#1B4332]">{w.s1Title}</h2>
        <p className="text-[#1F2937]">{w.s1P1}</p>
        <p className="text-[#1F2937]">{w.s1P2}</p>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-3">
        <h2 className="text-2xl font-bold text-[#1B4332]">{w.s2Title}</h2>
        <p className="text-[#1F2937]">{w.s2P1}</p>
        <p className="text-[#1F2937]">{w.s2P2}</p>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-3">
        <h2 className="text-2xl font-bold text-[#1B4332]">{w.s3Title}</h2>
        <p className="text-[#1F2937]">{w.s3P1}</p>
        <p className="text-[#1F2937]">{w.s3P2}</p>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-3">
        <h2 className="text-2xl font-bold text-[#1B4332]">{w.s4Title}</h2>
        <p className="text-[#1F2937]">{w.s4P1}</p>
        <div className="bg-[#E8F5E9] border border-[#2E7D32]/30 rounded-lg p-4 space-y-2">
          <h3 className="text-base font-bold text-[#1B4332]">
            {w.s4ExampleTitle}
          </h3>
          <p className="text-[#1F2937]">{w.s4ExampleDesc}</p>
        </div>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-4">
        <h2 className="text-2xl font-bold text-[#1B4332]">{w.s5Title}</h2>
        <p className="text-[#1F2937]">{w.s5Intro}</p>
        <div className="space-y-3">
          <div className="border-l-4 border-[#2E7D32] pl-4 py-1">
            <h3 className="text-lg font-bold text-[#1F2937]">{w.r1Title}</h3>
            <p className="text-[#64748B]">{w.r1Desc}</p>
          </div>
          <div className="border-l-4 border-amber-600 pl-4 py-1">
            <h3 className="text-lg font-bold text-[#1F2937]">{w.r2Title}</h3>
            <p className="text-[#64748B]">{w.r2Desc}</p>
          </div>
          <div className="border-l-4 border-slate-600 pl-4 py-1">
            <h3 className="text-lg font-bold text-[#1F2937]">{w.r3Title}</h3>
            <p className="text-[#64748B]">{w.r3Desc}</p>
          </div>
        </div>
      </section>

      <div className="pt-2">
        <Link
          href="/check"
          className="inline-flex items-center justify-center min-h-[52px] px-7 py-3 rounded-xl bg-[#2E7D32] text-white font-bold text-lg hover:bg-[#1B4332] transition-colors shadow-xs"
        >
          {w.cta}
        </Link>
      </div>
    </article>
  );
}
