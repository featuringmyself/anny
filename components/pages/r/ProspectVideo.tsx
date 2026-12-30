"use client";

import { Play } from "lucide-react";

import { captureProspectEvent } from "./capture";
import type { ProspectReport } from "./types";

type ProspectVideoProps = {
  report: ProspectReport;
};

export default function ProspectVideo({ report }: ProspectVideoProps) {
  const href =
    report.videoFallbackUrl?.trim() || report.videoEmbedUrl?.trim() || null;
  if (!href) return null;

  const heading = report.videoHeading ?? "914 published articles. 1 AI shortlist.";
  const caption =
    report.videoCaption ?? `Walkthrough for ${report.preparedFor}`;

  const track = () => {
    captureProspectEvent("prospect_report_video_clicked", {
      slug: report.slug,
      brand: report.brand,
      source: "card",
      destination: href,
    });
  };

  return (
    <section
      aria-labelledby="walkthrough-heading"
      className="border-y border-[#225864]/12 bg-[#F7F7F7]/40"
    >
      <div className="px-6 py-5 md:px-12 md:py-6">
        <p className="mb-3 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
          Walkthrough
        </p>

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={track}
          className="group relative mx-auto block aspect-video w-full max-w-3xl overflow-hidden rounded-xl border border-[#225864]/20 bg-[#0c252c] shadow-[0_24px_60px_-28px_rgba(17,51,60,0.55)] outline-none transition duration-300 hover:border-[#225864]/35 focus-visible:ring-2 focus-visible:ring-[#225864]/45 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF8]"
          aria-label={`${heading}. ${caption}. Watch walkthrough (opens in a new tab)`}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.22]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,88,100,0.35)_0%,transparent_62%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#07171c]/90 to-transparent"
          />

          <div className="relative z-10 flex h-full flex-col items-center justify-between px-6 py-6 text-center sm:px-10 sm:py-8">
            <div className="max-w-2xl">
              <h2
                id="walkthrough-heading"
                className="text-xl font-medium tracking-tight text-[#F7F7F7] text-balance sm:text-2xl md:text-[1.75rem]"
              >
                {heading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#b7c7cc] sm:text-[0.95rem]">
                {caption}
              </p>
            </div>

            <span className="inline-flex size-14 items-center justify-center rounded-full border border-white/25 bg-white/10 text-[#F7F7F7] shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-sm transition duration-300 group-hover:scale-110 group-hover:bg-white/16 sm:size-16">
              <Play
                className="size-6 translate-x-0.5 fill-current sm:size-7"
                aria-hidden
              />
            </span>

            <p className="text-xs font-medium tracking-wide text-[#9eb0b6] sm:text-sm">
              Watch walkthrough (opens in a new tab)
            </p>
          </div>
        </a>
      </div>
    </section>
  );
}
