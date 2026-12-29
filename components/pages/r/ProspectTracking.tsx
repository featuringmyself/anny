"use client";

import { useEffect, useRef } from "react";

import { captureProspectEvent } from "./capture";

type ProspectTrackingProps = {
  slug: string;
  brand: string;
};

const MILESTONES = [25, 50, 75, 100] as const;

export default function ProspectTracking({
  slug,
  brand,
}: ProspectTrackingProps) {
  const fired = useRef(new Set<number>());

  useEffect(() => {
    captureProspectEvent("prospect_report_viewed", { slug, brand });

    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const pct = Math.min(
        100,
        Math.round((window.scrollY / scrollable) * 100),
      );
      for (const milestone of MILESTONES) {
        if (pct >= milestone && !fired.current.has(milestone)) {
          fired.current.add(milestone);
          captureProspectEvent("prospect_report_scroll", {
            slug,
            brand,
            percent: milestone,
          });
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [slug, brand]);

  return null;
}
