"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

const STORAGE_KEY = "pacs-ready-large-text";

/**
 * Toggles the `large-text` class on <html> and remembers the choice locally.
 */
export default function LargeTextToggle() {
  const [largeText, setLargeText] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "true") {
        document.documentElement.classList.add("large-text");
        setLargeText(true);
      }
    } catch {
      // Ignore storage errors in restricted browsers.
    }
  }, []);

  function toggle() {
    const next = !largeText;
    setLargeText(next);
    if (next) {
      document.documentElement.classList.add("large-text");
    } else {
      document.documentElement.classList.remove("large-text");
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      // Ignore storage errors.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={largeText}
      className="min-h-[44px] px-4 py-2 rounded-lg border-2 border-[#2E7D32] bg-white text-[#1B4332] font-semibold text-base hover:bg-[#E8F5E9] transition-colors cursor-pointer"
    >
      {largeText ? t.largeTextOn : t.largeText}
    </button>
  );
}
