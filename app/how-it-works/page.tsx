import type { Metadata } from "next";
import HowItWorksContent from "@/components/HowItWorksContent";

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
  return <HowItWorksContent />;
}
