"use client";

import { useEffect } from "react";

/**
 * Registers the service worker for offline support.
 */
export default function SwRegister() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
      return;
    }

    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Ignore registration failure in unsupported or restricted contexts.
    });
  }, []);

  return null;
}
