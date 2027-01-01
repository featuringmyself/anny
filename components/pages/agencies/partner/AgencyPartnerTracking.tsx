"use client";

import { useEffect } from "react";
import posthog from "posthog-js";

export function captureAgencyPartnerEvent(
  event: string,
  properties?: Record<string, string | number | boolean | null | undefined>,
): void {
  try {
    if (typeof window === "undefined") return;
    if (typeof posthog?.capture !== "function") return;
    posthog.capture(event, properties);
  } catch {
    // Never break the partner page for analytics.
  }
}

export default function AgencyPartnerTracking() {
  useEffect(() => {
    captureAgencyPartnerEvent("agency_partner_page_viewed");
  }, []);

  return null;
}
