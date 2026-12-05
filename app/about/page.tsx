import type { Metadata } from "next";
import AboutContent from "@/components/AboutContent";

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
  return <AboutContent />;
}
