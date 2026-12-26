"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { logEvent } from "@/config/firebase";

// Komponen tak-terlihat (no UI) yang nge-log "page_view" ke Firebase Analytics
// setiap kali pathname berubah — termasuk navigasi client-side antar halaman
// (/ ke /apk dst), yang nggak otomatis ke-track tanpa ini.
export default function AnalyticsTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const query = searchParams.toString();
    try {
      logEvent("page_view", {
        page_path: query ? `${pathname}?${query}` : pathname,
        page_location: typeof window !== "undefined" ? window.location.href : undefined
      });
    } catch (err) {
      console.error("Analytics page_view gagal (diabaikan):", err);
    }
  }, [pathname, searchParams]);

  return null;
}
