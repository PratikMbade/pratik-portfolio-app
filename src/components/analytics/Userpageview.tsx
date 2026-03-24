/* eslint-disable @typescript-eslint/ban-ts-comment */
"use client";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";

// Sends a new pageview to GA4 on every route change
export function usePageView(GA_ID: string) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!GA_ID || typeof window === "undefined") return;
    const url = pathname + (searchParams.toString() ? `?${searchParams}` : "");
    // @ts-ignore
    window.gtag?.("config", GA_ID, { page_path: url });
  }, [pathname, searchParams, GA_ID]);
}