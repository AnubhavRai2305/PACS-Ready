"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { PAGE_TRANSLATIONS } from "@/lib/i18n-pages";

export default function HomeBody() {
  const { lang } = useLanguage();
  const h = PAGE_TRANSLATIONS[lang].home;

  return (
    <>
      <section aria-labelledby="who-for-heading" className="space-y-4">
        <h2 id="who-for-heading" className="text-2xl font-bold text-slate-900">
          {h.whoForHeading}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <h3 className="text-lg font-bold text-[#14532d]">
              {h.smallFarmersTitle}
            </h3>
            <p className="text-slate-700">{h.smallFarmersDesc}</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <h3 className="text-lg font-bold text-[#14532d]">
              {h.offlineTitle}
            </h3>
            <p className="text-slate-700">{h.offlineDesc}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="steps-heading" className="space-y-4">
        <h2 id="steps-heading" className="text-2xl font-bold text-slate-900">
          {h.stepsHeading}
        </h2>
        <ol className="grid gap-4 sm:grid-cols-3">
          <li className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#14532d] text-white font-bold">
              1
            </span>
            <h3 className="text-lg font-bold text-slate-900">{h.step1Title}</h3>
            <p className="text-slate-700">{h.step1Desc}</p>
          </li>
          <li className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#14532d] text-white font-bold">
              2
            </span>
            <h3 className="text-lg font-bold text-slate-900">{h.step2Title}</h3>
            <p className="text-slate-700">{h.step2Desc}</p>
          </li>
          <li className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#14532d] text-white font-bold">
              3
            </span>
            <h3 className="text-lg font-bold text-slate-900">{h.step3Title}</h3>
            <p className="text-slate-700">{h.step3Desc}</p>
          </li>
        </ol>
      </section>

      <section className="bg-amber-50 border-2 border-amber-300 rounded-xl p-5 space-y-2">
        <h2 className="text-lg font-bold text-amber-950">
          {h.importantNoteTitle}
        </h2>
        <p className="text-slate-800">{h.importantNoteDesc}</p>
      </section>
    </>
  );
}
