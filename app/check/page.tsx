import type { Metadata } from "next";
import CheckTool from "@/components/CheckTool";

export const metadata: Metadata = {
  title: "Check My Grain",
  description:
    "Check whether to dry your paddy or wheat first, go to PACS now, or sell locally based on grain condition, 5-day Bihar weather, and loan urgency.",
  alternates: {
    canonical: "/check",
  },
  openGraph: {
    title: "Check My Grain | PACS-Ready",
    description:
      "Simple 1-minute check for Bihar paddy and wheat farmers before visiting PACS.",
    url: "/check",
  },
};

export default function CheckPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          Check Your Grain Readiness
        </h1>
        <p className="text-lg text-slate-700">
          This tool checks your crop, grain dampness, 5-day local rain forecast for your Bihar district, PACS registration, and any urgent loan deadline.
        </p>
        <p className="text-base text-slate-700 bg-amber-50 border border-amber-300 rounded-xl px-4 py-3">
          <strong>Estimate only:</strong> This is a simple planning guide, not official PACS or government advice. Confirm moisture limits, MSP rates, and documents with your local PACS office.
        </p>
      </header>

      <CheckTool />
    </div>
  );
}
