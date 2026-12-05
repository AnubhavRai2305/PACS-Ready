import type { Metadata } from "next";
import CheckTool from "@/components/CheckTool";
import CheckPageHeader from "@/components/CheckPageHeader";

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
      <CheckPageHeader />

      <CheckTool />
    </div>
  );
}
