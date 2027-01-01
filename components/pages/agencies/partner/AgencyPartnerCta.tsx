"use client";

import Link from "next/link";

import { brand } from "@/components/Home/brand";
import { Button } from "@/components/ui/button";

import { captureAgencyPartnerEvent } from "./AgencyPartnerTracking";

const CTA_URL = "https://cal.com/dodox/quick-chat";

type AgencyPartnerCtaProps = {
  className?: string;
  size?: "default" | "lg";
  label?: string;
  tone?: "hero" | "dark";
};

export default function AgencyPartnerCta({
  className,
  size = "lg",
  label = "Book a 15 minute partner call",
  tone = "hero",
}: AgencyPartnerCtaProps) {
  const toneClass =
    tone === "dark"
      ? "h-12 cursor-pointer rounded-lg border border-transparent px-6 text-base font-semibold text-[#11333c] hover:bg-white"
      : "h-12 cursor-pointer rounded-lg border border-zinc-900 bg-brand px-6 text-base font-semibold text-white shadow-sm hover:bg-emerald-50 hover:text-black";

  return (
    <Button
      size={size}
      className={className ?? toneClass}
      style={tone === "dark" ? { backgroundColor: brand.lime } : undefined}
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
