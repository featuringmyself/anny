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

export default function BookOwshoCallButton({
  compact = false,
  placement,
  variant = "button",
}: BookOwshoCallButtonProps) {
  if (variant === "card") {
    return (
      <Link
        href={BOOKING_HREF}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${BOOKING_LABEL} (opens in a new tab)`}
        onClick={() => trackBooking(placement)}
        className="mt-8 flex w-full flex-col gap-5 rounded-2xl border border-[#11333c] bg-[#11333c] px-5 py-6 text-white transition hover:bg-[#225864] focus-visible:ring-2 focus-visible:ring-[#225864]/35 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF8] focus-visible:outline-none sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:py-8"
      >
        <div className="max-w-2xl">
          <p className="text-[1.02rem] leading-7 text-white/85">
            Bring these to a 10 minute call. That is enough to settle them and
            choose what to work on first.
          </p>
          <span className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white bg-white px-5 text-sm font-medium text-[#11333c] sm:text-[0.95rem]">
            <Calendar className="size-4" strokeWidth={1.5} aria-hidden />
            {BOOKING_LABEL}
          </span>
        </div>
        <p className="text-sm font-medium text-white/90">
          Rudra Narayan Ghosh, Dodox
        </p>
      </Link>
    );
  }

  return (
    <Link
      href={BOOKING_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${BOOKING_LABEL} (opens in a new tab)`}
      onClick={() => trackBooking(placement)}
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
