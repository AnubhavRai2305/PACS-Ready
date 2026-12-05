import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import OfflineBanner from "@/components/OfflineBanner";
import LargeTextToggle from "@/components/LargeTextToggle";
import { LanguageProvider } from "@/components/LanguageProvider";
import LanguageSelector from "@/components/LanguageSelector";
import NavLinks from "@/components/NavLinks";
import SwRegister from "@/components/SwRegister";
import FooterInfo from "@/components/FooterInfo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://pacs-ready.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PACS-Ready | Paddy & Wheat Harvest Helper for Bihar",
    template: "%s | PACS-Ready",
  },
  description:
    "Simple, free helper for small paddy and wheat farmers in Bihar to decide whether to dry grain, visit PACS now, or sell locally.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "PACS-Ready",
    title: "PACS-Ready | Paddy & Wheat Harvest Helper for Bihar",
    description:
      "Check grain readiness, local rain risk, and simple next steps before going to your PACS centre.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "PACS-Ready | Paddy & Wheat Harvest Helper for Bihar",
    description:
      "Check grain readiness, local rain risk, and simple next steps before going to your PACS centre.",
  },
};

export const viewport: Viewport = {
  themeColor: "#1B4332",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body className="flex flex-col min-h-screen bg-[#F8FAF5] text-[#1F2937] antialiased">
        <LanguageProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-[#1B4332] focus:text-white focus:px-4 focus:py-3 focus:rounded-lg focus:font-semibold"
          >
            Skip to main content
          </a>

          <OfflineBanner />

          <header className="bg-white border-b border-slate-200 shadow-xs">
            <div className="max-w-4xl mx-auto px-3 sm:px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 min-h-[44px] px-1 text-xl font-extrabold tracking-tight text-[#1B4332] hover:opacity-90"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#2E7D32] text-[#E8F5E9] shadow-xs"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 21V9m0 0c0-3.5-3-6-6-6 0 3.5 2.5 6 6 6Zm0 0c0-3.5 3-6 6-6 0 3.5-2.5 6-6 6Zm0 5c0-3-2.5-5-5-5 0 3 2 5 5 5Zm0 0c0-3 2.5-5 5-5 0 3-2 5-5 5Z"
                    />
                  </svg>
                </span>
                <span>PACS-Ready</span>
              </Link>

              <div className="flex flex-wrap items-center gap-2 max-w-full">
                <LanguageSelector />
                <LargeTextToggle />
              </div>
            </div>

            <nav
              aria-label="Main navigation"
              className="bg-[#1B4332] text-white"
            >
              <NavLinks />
            </nav>
          </header>

          <main id="main-content" className="flex-1 w-full max-w-4xl mx-auto px-3 sm:px-4 py-6 sm:py-8">
            {children}
          </main>

          <footer className="bg-[#1B4332] text-white mt-12 border-t-4 border-[#2E7D32]">
          <div className="max-w-4xl mx-auto px-4 py-8 space-y-4">
            <NavLinks variant="footer" />
            <FooterInfo />
          </div>
        </footer>

          <SwRegister />
        </LanguageProvider>
      </body>
    </html>
  );
}
