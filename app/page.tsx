import type { Metadata } from "next";
import Link from "next/link";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://pacs-ready.vercel.app";

export const metadata: Metadata = {
  title: "PACS-Ready | Paddy & Wheat Harvest Helper for Bihar",
  description:
    "Free, simple helper for small paddy and wheat farmers in Bihar to check grain readiness, local rain risk, and next steps before visiting PACS.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "PACS-Ready | Paddy & Wheat Harvest Helper for Bihar",
    description:
      "Check if you should dry your grain, go to PACS now, or sell locally. Works offline and needs no sign-up.",
    url: "/",
  },
};

const webAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "PACS-Ready",
  url: siteUrl,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any",
  description:
    "A simple harvest readiness and PACS decision helper for small paddy and wheat farmers in Bihar.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Bihar, India",
  },
};

export default function HomePage() {
  return (
    <div className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />

      <section className="bg-white border-2 border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
        <p className="inline-block bg-amber-100 text-amber-950 font-semibold px-3 py-1 rounded-full text-sm border border-amber-300">
          For paddy &amp; wheat farmers in Bihar
        </p>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
          Know if your grain is ready for PACS before you travel
        </h1>

        <p className="text-lg text-slate-700 leading-relaxed">
          PACS-Ready is a free, simple tool for small paddy and wheat farmers in Bihar. In less than a minute, it helps you decide whether to <strong>dry your grain first</strong>, <strong>go to PACS now</strong>, or <strong>consider a local trader</strong> if you have an urgent loan due.
        </p>

        <div className="flex flex-wrap gap-4 pt-2">
          <Link
            href="/check"
            className="inline-flex items-center justify-center min-h-[52px] px-7 py-3 rounded-xl bg-[#14532d] text-white font-bold text-lg hover:bg-green-800 transition-colors shadow-sm"
          >
            Check My Grain Now
          </Link>
          <Link
            href="/how-it-works"
            className="inline-flex items-center justify-center min-h-[52px] px-6 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 font-semibold text-lg hover:bg-slate-50 transition-colors"
          >
            How It Works
          </Link>
        </div>

        <p className="text-sm text-slate-600">
          No sign-up needed. Works with taps, not typing. Works offline after first visit.
        </p>
      </section>

      <section aria-labelledby="who-for-heading" className="space-y-4">
        <h2 id="who-for-heading" className="text-2xl font-bold text-slate-900">
          Who this tool is for
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <h3 className="text-lg font-bold text-[#14532d]">
              Small &amp; marginal farmers
            </h3>
            <p className="text-slate-700">
              Built for farmers who want a quick, clear answer without reading long government circulars or paying for trips with damp grain.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <h3 className="text-lg font-bold text-[#14532d]">
              Low-network &amp; offline use
            </h3>
            <p className="text-slate-700">
              Saves your last district weather on your phone so you can still run a check in the field when mobile data drops.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="steps-heading" className="space-y-4">
        <h2 id="steps-heading" className="text-2xl font-bold text-slate-900">
          How it works in 3 simple steps
        </h2>
        <ol className="grid gap-4 sm:grid-cols-3">
          <li className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#14532d] text-white font-bold">
              1
            </span>
            <h3 className="text-lg font-bold text-slate-900">
              Tap your crop &amp; district
            </h3>
            <p className="text-slate-700">
              Pick paddy or wheat, choose your Bihar district, and tap how dry or damp your grain feels.
            </p>
          </li>
          <li className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#14532d] text-white font-bold">
              2
            </span>
            <h3 className="text-lg font-bold text-slate-900">
              Add optional loan info
            </h3>
            <p className="text-slate-700">
              Tell us if you are registered with PACS and if you have an urgent loan due in the next few days.
            </p>
          </li>
          <li className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#14532d] text-white font-bold">
              3
            </span>
            <h3 className="text-lg font-bold text-slate-900">
              Get a clear next step
            </h3>
            <p className="text-slate-700">
              See whether to dry first, go to PACS now, or sell locally, plus a simple checklist to prepare.
            </p>
          </li>
        </ol>
      </section>

      <section className="bg-amber-50 border-2 border-amber-300 rounded-xl p-5 space-y-2">
        <h2 className="text-lg font-bold text-amber-950">Important note</h2>
        <p className="text-slate-800">
          PACS-Ready gives an estimate using simple rules and public weather forecasts. It is not official PACS or government advice. Always confirm current rates, moisture limits, and required papers at your local PACS centre.
        </p>
      </section>
    </div>
  );
}
