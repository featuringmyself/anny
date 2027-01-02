"use client";

import Link from "next/link";
import { Calendar } from "lucide-react";

import { captureProspectEvent } from "../capture";

const SLUG = "owsho";
const BRAND = "Owsho";
export const BOOKING_HREF = "https://cal.com/dodox/quick-chat";
export const BOOKING_LABEL = "Book a quick chat";

type BookOwshoCallButtonProps = {
  /** Compact control for the first screen; full size when shown as a button. */
  compact?: boolean;
  placement: "top" | "close";
  /** First screen uses a pill button. The close uses a full width card. */
  variant?: "button" | "card";
};

function trackBooking(placement: "top" | "close") {
  captureProspectEvent("prospect_report_cta_clicked", {
    slug: SLUG,
    brand: BRAND,
    destination: BOOKING_HREF,
    placement,
  });
}

function BookingLink({
  compact,
  placement,
  fullWidth = false,
  tone = "ink",
}: {
  compact?: boolean;
  placement: "top" | "close";
  fullWidth?: boolean;
  tone?: "ink" | "brand";
}) {
  return (
    <Link
      href={BOOKING_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${BOOKING_LABEL} (opens in a new tab)`}
      onClick={() => trackBooking(placement)}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none ${
        tone === "brand"
          ? "border border-[#45ab8d] bg-[#45ab8d] text-[#0b2228] hover:bg-[#5bb89b] focus-visible:ring-[#45ab8d]/50 focus-visible:ring-offset-[#0b2228]"
          : "border border-[#11333c] bg-[#11333c] text-white hover:bg-[#225864] focus-visible:ring-[#225864]/35 focus-visible:ring-offset-[#FAFAF8]"
      } ${
        compact
          ? "h-9 px-3.5 text-sm font-medium"
          : "h-12 px-6 text-[0.95rem]"
      } ${fullWidth ? "w-full sm:w-auto" : ""}`}
    >
      <Calendar
        className={compact ? "size-3.5" : "size-4"}
        strokeWidth={1.75}
        aria-hidden
      />
      {BOOKING_LABEL}
    </Link>
  );
}

export default function BookOwshoCallButton({
  compact = false,
  placement,
  variant = "button",
}: BookOwshoCallButtonProps) {
  if (variant === "card") {
    return (
      <div className="mt-8 overflow-hidden rounded-2xl bg-[#0b2228] text-white shadow-[0_20px_48px_-28px_rgba(11,34,40,0.85)]">
        <div className="h-1.5 bg-[#45ab8d]" />
        <div className="flex flex-col gap-6 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-8 sm:py-8">
          <div className="min-w-0 flex-1">
            <p className="max-w-[36rem] text-[1.08rem] font-medium leading-7 text-balance text-white sm:text-[1.28rem] sm:leading-8">
              Bring these to a 10 minute call. That is enough to settle them and
              choose what to work on first.
            </p>
            <p className="mt-3 text-sm font-medium text-white">
              Rudra Narayan Ghosh, Dodox
            </p>
          </div>
          <div className="shrink-0">
            <BookingLink placement={placement} fullWidth tone="brand" />
          </div>
        </div>
      </div>
    );
  }

  return <BookingLink compact={compact} placement={placement} />;
}
