import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About & Disclaimer",
  description:
    "Learn about PACS-Ready limits, assumptions, unverified config items, privacy policy, and official disclaimer.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About PACS-Ready",
    description:
      "Limits, assumptions, privacy, and disclaimer for the PACS-Ready harvest helper.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <article className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          About PACS-Ready
        </h1>
        <p className="text-lg text-slate-700">
          What this tool can and cannot do, how we protect your privacy, and why some numbers are marked unverified.
        </p>
      </header>

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h2 className="text-2xl font-bold text-[#14532d]">
          Limits and assumptions
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li>
            District weather uses approximate coordinates for each of Bihar&apos;s 38 districts. Rain can vary from village to village.
          </li>
          <li>
            Drying days and PACS buffer days are simple planning estimates, not guaranteed timelines.
          </li>
          <li>
            Feeling grain by hand (dry, slightly damp, wet) is only a rough guide. A calibrated moisture meter at the PACS centre is the final check.
          </li>
        </ul>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h2 className="text-2xl font-bold text-[#14532d]">
          Unverified config items
        </h2>
        <p className="text-slate-700">
          Official MSP rates, moisture limits, and required document lists can change each season or differ locally. Any item that has not been officially verified in our configuration is clearly marked with an <strong>unverified</strong> badge.
        </p>
        <p className="text-slate-700">
          When an MSP rate is unverified, PACS-Ready hides money difference figures rather than guessing.
        </p>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h2 className="text-2xl font-bold text-[#14532d]">
          Privacy: no personal data stored
        </h2>
        <p className="text-slate-700">
          PACS-Ready does not ask for your name, phone number, Aadhaar, or bank details. Your check runs directly in your browser.
        </p>
        <p className="text-slate-700">
          Only your text-size setting and cached district weather are saved locally on your own device so the app can work offline.
        </p>
      </section>

      <section className="bg-amber-50 border-2 border-amber-300 rounded-xl p-6 space-y-2">
        <h2 className="text-xl font-bold text-amber-950">
          Disclaimer
        </h2>
        <p className="text-slate-800">
          PACS-Ready is an independent planning helper provided for general information only. It is not affiliated with any government department or PACS society and does not provide official agricultural, financial, or legal advice. Always verify current rules, dates, rates, and document requirements with your local PACS office.
        </p>
      </section>

      <div className="pt-2">
        <Link
          href="/check"
          className="inline-flex items-center justify-center min-h-[52px] px-7 py-3 rounded-xl bg-[#14532d] text-white font-bold text-lg hover:bg-green-800 transition-colors"
        >
          Go to Check Tool
        </Link>
      </div>
    </article>
  );
}
