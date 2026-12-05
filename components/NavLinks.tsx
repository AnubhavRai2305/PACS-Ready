"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/LanguageProvider";

export default function NavLinks({
  variant = "header",
}: {
  variant?: "header" | "footer";
}) {
  const { t } = useLanguage();
  const pathname = usePathname();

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
            className="inline-flex items-center min-h-[44px] underline decoration-[#E8F5E9]/60 hover:text-[#E8F5E9]"
          >
            {link.label}
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-2 sm:px-4 py-1.5 flex flex-wrap items-center gap-1.5">
      {navLinks.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={`inline-flex items-center min-h-[44px] px-3.5 py-2 text-base font-semibold rounded-lg transition-colors ${
              isActive
                ? "bg-[#E8F5E9] text-[#1B4332] shadow-xs"
                : "text-white hover:bg-[#2E7D32]"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </div>
  );
}
