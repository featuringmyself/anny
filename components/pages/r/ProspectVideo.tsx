"use client";

import { ExternalLink } from "lucide-react";

import { toProspectVideoEmbedSrc } from "@/lib/r/video-embed";

import { captureProspectEvent } from "./capture";
import type { ProspectReport } from "./types";

type ProspectVideoProps = {
  report: ProspectReport;
};

export default function ProspectVideo({ report }: ProspectVideoProps) {
  if (!report.videoEmbedUrl) return null;

  const embedSrc = toProspectVideoEmbedSrc(report.videoEmbedUrl);
  if (!embedSrc) return null;

  const heading = report.videoHeading ?? "Watch the walkthrough";
  const caption =
    report.videoCaption ??
    "A short walkthrough of this AI visibility brief";
  const fallbackUrl =
    report.videoFallbackUrl?.trim() || report.videoEmbedUrl.trim();

  const track = (source: "iframe" | "fallback") => {
    captureProspectEvent("prospect_report_video_clicked", {
      slug: report.slug,
      brand: report.brand,
      source,
      destination: source === "fallback" ? fallbackUrl : embedSrc,
    });
  };

  return (
    <section
      aria-labelledby="walkthrough-heading"
      className="border-y border-[#225864]/12 bg-[#F7F7F7]/40"
    >
      <div className="px-6 py-8 md:px-12 md:py-10">
        <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
          Walkthrough
        </p>
        <h2
          id="walkthrough-heading"
          className="max-w-2xl text-xl font-medium tracking-tight text-[#11333c] md:text-2xl"
        >
          {heading}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5c6b73]">
          {caption}
        </p>

        <div
          className="mt-6 overflow-hidden rounded-xl border border-[#225864]/15 bg-[#0c252c]"
          onPointerDown={() => track("iframe")}
        >
          <div className="relative aspect-video w-full">
            <iframe
              src={embedSrc}
              title={caption}
              className="absolute inset-0 h-full w-full"
              allow="autoplay; fullscreen"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>

        <p className="mt-3">
          <a
            href={fallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#225864] transition hover:text-[#11333c]"
            onClick={() => track("fallback")}
          >
            Open video in a new tab
            <ExternalLink className="size-3.5 shrink-0 opacity-60" aria-hidden />
          </a>
        </p>
      </div>
    </section>
  );
}
