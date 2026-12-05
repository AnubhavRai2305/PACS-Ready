import type { Metadata } from "next";
import QaViewer from "@/components/QaViewer";

export const metadata: Metadata = {
  title: "Jury Q&A Cheat Sheet",
  description:
    "Internal jury Q&A preparation sheet for PACS-Ready grounded in the actual repository.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function QaPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          PACS-Ready — Jury Q&amp;A Cheat Sheet
        </h1>
        <p className="text-lg text-slate-700">
          Honest, repo-verified answers for hackathon judges. This page is marked{" "}
          <code>noindex</code> and excluded from <code>sitemap.xml</code>.
        </p>
      </header>

      <QaViewer />
    </div>
  );
}
