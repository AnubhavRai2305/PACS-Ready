import type { Metadata } from "next";
import HomeHero from "@/components/HomeHero";
import HomeBody from "@/components/HomeBody";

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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webAppJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <HomeHero />

      <HomeBody />
    </div>
  );
}
