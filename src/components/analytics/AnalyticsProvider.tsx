"use client";
import { Suspense } from "react";
import { usePageView } from "@/components/analytics/Userpageview";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";

function Inner() {
  usePageView(GA_ID);
  return null;
}

// Wrap in Suspense because useSearchParams() requires it in App Router
export function AnalyticsProvider() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}