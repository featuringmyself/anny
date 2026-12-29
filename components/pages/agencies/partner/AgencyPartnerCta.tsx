"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";

import { captureAgencyPartnerEvent } from "./AgencyPartnerTracking";

const CTA_URL = "https://cal.com/dodox/quick-chat";

type AgencyPartnerCtaProps = {
  className?: string;
  size?: "default" | "lg";
  label?: string;
};

export default function AgencyPartnerCta({
  className,
  size = "lg",
  label = "Book a 15 minute partner call",
}: AgencyPartnerCtaProps) {
  return (
    <Button
      size={size}
      className={
        className ??
        "h-11 rounded-lg bg-[#45ab8d] px-6 text-sm font-semibold text-[#0c252c] hover:bg-[#3d9a7e]"
      }
      render={
        <Link
          href={CTA_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            captureAgencyPartnerEvent("agency_partner_cta_clicked", {
              destination: CTA_URL,
            });
          }}
        />
      }
    >
      {label}
    </Button>
  );
}
