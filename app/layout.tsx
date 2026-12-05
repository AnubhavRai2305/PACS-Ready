import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import OfflineBanner from "@/components/OfflineBanner";
import LargeTextToggle from "@/components/LargeTextToggle";
import SwRegister from "@/components/SwRegister";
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
      "Check grain readiness, 5-day local rain risk, and simple next steps before going to your PACS centre.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "PACS-Ready | Paddy & Wheat Harvest Helper for Bihar",
    description:
      "Check grain readiness, 5-day local rain risk, and simple next steps before going to your PACS centre.",
  },
};

export const viewport: Viewport = {
  themeColor: "#14532d",
  width: "device-width",
  initialScale: 1,
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/check", label: "Check Grain" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body className="flex flex-col min-h-screen bg-[#faf8f5] text-slate-900 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-green-900 focus:text-white focus:px-4 focus:py-3 focus:rounded-lg focus:font-semibold"
        >
          Skip to main content
        </a>

        <OfflineBanner />

        <header className="bg-white border-b-2 border-slate-200">
          <div className="max-w-4xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 min-h-[48px] px-2 text-xl font-bold text-[#14532d] hover:underline"
            >
              <span
                aria-hidden="true"
                className="inline-block w-4 h-4 rounded-full bg-[#14532d] ring-4 ring-amber-400"
              />
              PACS-Ready
            </Link>

            <div className="flex items-center gap-2">
              <LargeTextToggle />
            </div>
          </div>

          <nav
            aria-label="Main navigation"
            className="bg-[#14532d] text-white"
          >
            <div className="max-w-4xl mx-auto px-2 sm:px-4 flex flex-wrap items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center min-h-[48px] px-3 py-2 text-base font-medium text-white hover:bg-green-800 rounded-md transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        </header>

        <main id="main-content" className="flex-1 w-full max-w-4xl mx-auto px-4 py-6 sm:py-8">
          {children}
        </main>

        <footer className="bg-slate-900 text-slate-100 mt-12 border-t-4 border-[#14532d]">
          <div className="max-w-4xl mx-auto px-4 py-8 space-y-4">
            <div className="flex flex-wrap gap-4 text-base">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center min-h-[48px] underline hover:text-amber-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <p className="text-base text-slate-200">
              <strong>Estimate only:</strong> PACS-Ready is a planning helper, not official PACS, MSP, or government advice. Always confirm moisture limits, rates, and required papers with your local PACS office.
            </p>
            <p className="text-sm text-slate-300">
              Privacy: No personal details are saved on our servers.
            </p>
          </div>
        </footer>

        <SwRegister />
      </body>
    </html>
  );
}
