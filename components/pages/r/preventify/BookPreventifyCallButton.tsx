"use client";

import Link from "next/link";
import { Calendar } from "lucide-react";

import { captureProspectEvent } from "../capture";

const SLUG = "preventify";
const BRAND = "SugarCARE Clinics (Preventify)";
export const BOOKING_HREF = "https://cal.com/dodox/quick-chat";
export const BOOKING_LABEL = "Book the 10 minute call";

type BookPreventifyCallButtonProps = {
  /** Compact control for the first screen; full size for the calibration close. */
  compact?: boolean;
  placement: "top" | "close";
};

export default function BookPreventifyCallButton({
  compact = false,
  placement,
}: BookPreventifyCallButtonProps) {
  return (
    <Link
      href={BOOKING_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${BOOKING_LABEL} (opens in a new tab)`}
      onClick={() => {
        captureProspectEvent("prospect_report_cta_clicked", {
          slug: SLUG,
          brand: BRAND,
          destination: BOOKING_HREF,
          placement,
        });
      }}
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-[#11333c] bg-[#11333c] font-medium text-white transition hover:bg-[#225864] focus-visible:ring-2 focus-visible:ring-[#225864]/35 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF8] focus-visible:outline-none ${
        compact
          ? "h-9 px-3.5 text-sm"
          : "h-11 px-5 text-sm sm:text-[0.95rem]"
      }`}
    >
      <Calendar
        className={compact ? "size-3.5" : "size-4"}
        strokeWidth={1.5}
        aria-hidden
      />
      {BOOKING_LABEL}
    </Link>
  );
}
