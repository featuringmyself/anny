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
  inverted = false,
}: {
  compact?: boolean;
  placement: "top" | "close";
  fullWidth?: boolean;
  inverted?: boolean;
}) {
  return (
    <Link
      href={BOOKING_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${BOOKING_LABEL} (opens in a new tab)`}
      onClick={() => trackBooking(placement)}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none ${
        inverted
          ? "border border-white bg-white text-[#11333c] hover:bg-white/90 focus-visible:ring-white/50 focus-visible:ring-offset-[#11333c]"
          : "border border-[#11333c] bg-[#11333c] text-white hover:bg-[#225864] focus-visible:ring-[#225864]/35 focus-visible:ring-offset-[#FAFAF8]"
      } ${
        compact
          ? "h-9 px-3.5 text-sm"
          : "h-11 px-5 text-sm sm:text-[0.95rem]"
      } ${fullWidth ? "w-full sm:w-auto" : ""}`}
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

export default function BookOwshoCallButton({
  compact = false,
  placement,
  variant = "button",
}: BookOwshoCallButtonProps) {
  if (variant === "card") {
    return (
      <div className="mt-8 overflow-hidden rounded-2xl border border-[#225864]/15 bg-[#11333c] text-white">
        <div className="flex flex-col gap-6 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10 sm:px-8 sm:py-8">
          <div className="min-w-0 flex-1">
            <p className="max-w-[34rem] text-[1.05rem] leading-7 text-balance text-white">
              Bring these to a 10 minute call. That is enough to settle them and
              choose what to work on first.
            </p>
            <p className="mt-3 text-sm font-medium text-white/70">
              Rudra Narayan Ghosh, Dodox
            </p>
          </div>
          <div className="shrink-0 sm:pl-4">
            <BookingLink placement={placement} fullWidth inverted />
          </div>
        </div>
      </div>
    );
  }

  return <BookingLink compact={compact} placement={placement} />;
}
