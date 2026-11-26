"use client";

import { useEffect } from "react";

export function PwaRegister() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("serviceWorker" in navigator)) return;

    const shouldRegister =
      process.env.NODE_ENV === "production" ||
      process.env.NEXT_PUBLIC_ENABLE_SW === "true";

    if (!shouldRegister) return;

    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Ignore registration errors in restricted contexts
    });
  }, []);

  return null;
}
