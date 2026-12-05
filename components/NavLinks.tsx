"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function NavLinks({
  variant = "header",
}: {
  variant?: "header" | "footer";
}) {
  const { t } = useLanguage();

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/check", label: t.nav.check },
    { href: "/how-it-works", label: t.nav.howItWorks },
    { href: "/faq", label: t.nav.faq },
    { href: "/about", label: t.nav.about },
  ];

  if (variant === "footer") {
    return (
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
    );
  }

  return (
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
  );
}
