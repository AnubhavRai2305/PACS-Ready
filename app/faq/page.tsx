import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about PACS in Bihar, grain rejection, registration, offline use, local weather, and urgent loans.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "FAQ | PACS-Ready",
    description:
      "Common questions about PACS procurement, grain moisture, registration, and how PACS-Ready works.",
    url: "/faq",
  },
};

const faqs = [
  {
    question: "What is PACS?",
    answer:
      "PACS stands for Primary Agricultural Credit Society. In Bihar, local PACS centres buy paddy and wheat from registered farmers during the procurement season.",
  },
  {
    question: "Why was my grain rejected?",
    answer:
      "Common reasons include high moisture (damp grain), excess chaff or foreign matter, or incomplete farmer registration. Drying and cleaning grain before visiting helps reduce the risk of rejection.",
  },
  {
    question: "Do I need registration?",
    answer:
      "Yes, selling at a PACS centre normally requires farmer registration and verified land or crop records. If you are not sure whether you are registered, check with your local PACS office or CSC centre before transporting your grain.",
  },
  {
    question: "Is this advice official?",
    answer:
      "No. PACS-Ready provides a simple planning estimate based on your answers and public weather forecasts. It is not official PACS, MSP, or government advice. Always confirm rules, moisture limits, and rates with your local PACS office.",
  },
  {
    question: "Does it work offline?",
    answer:
      "Yes. After you open PACS-Ready once with internet, the pages and decision rules are saved on your phone. If you go offline later, you can still run checks using your last saved district weather or without weather.",
  },
  {
    question: "How is local weather used?",
    answer:
      "We check the 5-day rain forecast for your selected Bihar district using approximate district coordinates. This helps estimate how soon you may have dry days to sun-dry damp grain.",
  },
  {
    question: "What if I have a loan due?",
    answer:
      "If you enter an optional loan due date, the tool checks whether drying and selling at PACS can finish before your deadline. If cash is needed sooner than PACS can be completed, it may suggest considering a local trader.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function FaqPage() {
  return (
    <div className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          Frequently Asked Questions
        </h1>
        <p className="text-lg text-slate-700">
          Simple answers about PACS, grain readiness, and how this tool works.
        </p>
      </header>

      <section aria-label="Questions and answers" className="space-y-4">
        {faqs.map((item) => (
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
          Check My Grain
        </Link>
      </div>
    </div>
  );
}
