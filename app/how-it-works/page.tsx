import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Plain-English guide to PACS in Bihar, MSP, grain moisture, drying assumptions, and the 3 decision rules used by PACS-Ready.",
  alternates: {
    canonical: "/how-it-works",
  },
  openGraph: {
    title: "How PACS-Ready Works",
    description:
      "Understand PACS, grain moisture, drying time, and how PACS-Ready chooses your next step.",
    url: "/how-it-works",
  },
};

export default function HowItWorksPage() {
  return (
    <article className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          How PACS-Ready Works
        </h1>
        <p className="text-lg text-slate-700">
          A plain-English guide to PACS in Bihar, grain moisture, and how this tool gives you a recommendation.
        </p>
      </header>

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h2 className="text-2xl font-bold text-[#14532d]">
          1. What is PACS in Bihar?
        </h2>
        <p className="text-slate-700">
          PACS stands for <strong>Primary Agricultural Credit Society</strong>. In Bihar, local PACS centres buy paddy and wheat from registered farmers during the government procurement season.
        </p>
        <p className="text-slate-700">
          Selling to PACS usually requires farmer registration and clean, dry grain that meets procurement quality standards.
        </p>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h2 className="text-2xl font-bold text-[#14532d]">
          2. What is MSP?
        </h2>
        <p className="text-slate-700">
          MSP stands for <strong>Minimum Support Price</strong>. It is the base price set by the government for crops like paddy and wheat each season.
        </p>
        <p className="text-slate-700">
          Because official MSP rates change by season and crop variety, PACS-Ready marks MSP as <strong>unverified</strong> unless a verified season rate is loaded. When MSP is unverified, we hide all MSP money comparisons so you are never shown a guessed number.
        </p>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h2 className="text-2xl font-bold text-[#14532d]">
          3. Why grain moisture matters
        </h2>
        <p className="text-slate-700">
          Damp grain spoils quickly in storage and is often rejected or sent back at PACS centres. Taking damp grain to a centre can waste transport money and time.
        </p>
        <p className="text-slate-700">
          If you have a moisture meter reading, you can enter it. If you do not have a meter, you can simply tap whether your grain feels <strong>dry</strong>, <strong>slightly damp</strong>, or <strong>wet</strong>.
        </p>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h2 className="text-2xl font-bold text-[#14532d]">
          4. Drying and weather assumptions
        </h2>
        <p className="text-slate-700">
          PACS-Ready checks the 5-day rain forecast for your Bihar district to see when sunny or low-rain drying days are expected.
        </p>
        <div className="bg-amber-50 border border-amber-300 rounded-lg p-4 space-y-2">
          <h3 className="text-base font-bold text-amber-950">
            Illustrative example (not an official rule)
          </h3>
          <p className="text-slate-800">
            As an illustrative example, if grain is slightly damp it may need 1 to 2 dry days in the sun, while wet grain may need more days, plus a small buffer for PACS visit and queue time. Actual drying time depends on sunlight, wind, and how thickly the grain is spread.
          </p>
        </div>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="text-2xl font-bold text-[#14532d]">
          5. The 3 decision rules
        </h2>
        <p className="text-slate-700">
          Every check ends with one of three clear actions:
        </p>
        <div className="space-y-3">
          <div className="border-l-4 border-[#14532d] pl-4 py-1">
            <h3 className="text-lg font-bold text-slate-900">
              Go to PACS now
            </h3>
            <p className="text-slate-700">
              Your grain appears dry enough and no urgent block is found. Check your documents and contact your PACS centre to confirm timing.
            </p>
          </div>
          <div className="border-l-4 border-amber-600 pl-4 py-1">
            <h3 className="text-lg font-bold text-slate-900">
              Dry first, then go to PACS
            </h3>
            <p className="text-slate-700">
              Your grain is damp or wet, and you have enough time before any loan due date to dry it on upcoming dry days before visiting PACS.
            </p>
          </div>
          <div className="border-l-4 border-slate-600 pl-4 py-1">
            <h3 className="text-lg font-bold text-slate-900">
              Consider selling to a local trader
            </h3>
            <p className="text-slate-700">
              You have an urgent loan due sooner than your grain can be dried and sold at PACS, or you are not registered for PACS and need cash right away.
            </p>
          </div>
        </div>
      </section>

      <div className="pt-2">
        <Link
          href="/check"
          className="inline-flex items-center justify-center min-h-[52px] px-7 py-3 rounded-xl bg-[#14532d] text-white font-bold text-lg hover:bg-green-800 transition-colors"
        >
          Run a Check Now
        </Link>
      </div>
    </article>
  );
}
