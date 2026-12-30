"use client";

import { ExternalLink } from "lucide-react";

import { cn } from "@/lib/utils";

import { captureProspectEvent } from "./capture";
import ScreenshotLightbox from "./ScreenshotLightbox";
import type { ProspectReport } from "./types";

type MemoWedgeProps = {
  report: ProspectReport;
};

export default function MemoWedge({ report }: MemoWedgeProps) {
  const { wedge, diy } = report;

  return (
    <section
      aria-labelledby="wedge-heading"
      className="border-y border-[#225864]/12 bg-[#F7F7F7]/60"
    >
      <div className="px-6 py-12 md:px-12 md:py-16">
        <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
          {wedge.eyebrow}
        </p>
        <h2
          id="wedge-heading"
          className="max-w-2xl text-2xl font-medium tracking-tight text-[#11333c] text-balance md:text-3xl"
        >
          {wedge.headline}
        </h2>
        <p className="mt-4 max-w-3xl rounded-xl border border-[#225864]/12 bg-white px-5 py-4 text-sm leading-relaxed text-[#5c6b73]">
          <span className="font-medium text-[#11333c]">
            {wedge.insightLead}{" "}
          </span>
          {wedge.insightBody}
        </p>

        <div className="mt-8 grid min-w-0 gap-4 md:grid-cols-2">
          {wedge.corridors.map((corridor) => (
            <article
              key={corridor.id}
              className={cn(
                "min-w-0 overflow-hidden rounded-2xl border p-5 md:p-6",
                corridor.spotlight
                  ? "border-[#45ab8d]/40 bg-[#45ab8d]/[0.07]"
                  : "border-[#225864]/12 bg-white",
              )}
            >
              {corridor.spotlight ? (
                <p className="mb-2 font-mono text-[10px] font-medium tracking-wide text-[#2a6b4a] uppercase">
                  {corridor.spotlightLabel ?? "Uncontested corridor"}
                </p>
              ) : null}
              <div className="flex items-start justify-between gap-3">
                <h3 className="min-w-0 text-base font-medium tracking-tight text-[#11333c] text-balance">
                  {corridor.name}
                </h3>
                <p
                  className={cn(
                    "shrink-0 text-xl font-medium tabular-nums",
                    corridor.appearanceLabel.startsWith("0")
                      ? "text-[#b42318]"
                      : "text-[#225864]",
                  )}
                >
                  {corridor.appearanceLabel}
                </p>
              </div>
              <p className="mt-2 text-xs text-[#225864]/70">{corridor.peers}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#5c6b73]">
                {corridor.takeaway}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <h3 className="max-w-2xl text-xl font-medium tracking-tight text-[#11333c] md:text-2xl">
            {diy.headline}
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#5c6b73]">
            {diy.body}
          </p>

          <div className="mt-8 grid min-w-0 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
            <div className="min-w-0">
              <p className="mb-3 text-xs font-medium text-[#225864]/60">
                “{diy.prompt}”
              </p>
              <ScreenshotLightbox
                shot={diy.screenshot}
                imageClassName="max-h-[420px] object-top"
              />
            </div>

            <div className="grid min-w-0 gap-3">
              {diy.cards.map((card) => (
                <a
                  key={card.url}
                  href={card.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#225864]/12 bg-white p-5 transition hover:border-[#225864]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#225864]/35"
                  onClick={() => {
                    captureProspectEvent("prospect_report_citation_clicked", {
                      slug: report.slug,
                      brand: report.brand,
                      url: card.url,
                      source: card.source,
                    });
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-medium text-[#225864]">
                      {card.source}
                    </p>
                    <ExternalLink
                      className="size-3.5 shrink-0 text-[#225864]/35 transition group-hover:text-[#225864]"
                      aria-hidden
                    />
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-[#11333c]">
                    {card.title}
                  </p>
                  <p className="mt-1 text-[11px] text-[#225864]/50">
                    {card.published}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#5c6b73]">
                    {card.diagnosis}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
