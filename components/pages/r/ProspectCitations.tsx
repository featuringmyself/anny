"use client";

import { ExternalLink } from "lucide-react";

import { captureProspectEvent } from "./capture";
import ScreenshotLightbox from "./ScreenshotLightbox";
import type { ProspectReport } from "./types";

type ProspectCitationsProps = {
  report: ProspectReport;
};

export default function ProspectCitations({ report }: ProspectCitationsProps) {
  const { citations } = report;

  return (
    <section aria-labelledby="citations-heading" className="min-w-0">
      <div className="min-w-0 px-6 py-10 md:px-12 md:py-14">
        <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
          {citations.eyebrow}
        </p>
        <h2
          id="citations-heading"
          className="max-w-3xl text-2xl font-medium tracking-tight text-[#11333c] text-balance md:text-3xl"
        >
          {citations.headline}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#5c6b73]">
          {citations.intro}
        </p>

        <blockquote className="mt-8 max-w-3xl border-l-2 border-[#225864]/25 pl-5">
          <p className="text-base font-medium tracking-tight text-[#11333c] text-balance md:text-lg">
            “{citations.prompt}”
          </p>
        </blockquote>

        <div className="mt-8 max-w-3xl">
          <ScreenshotLightbox
            shot={citations.screenshot}
            imageClassName="max-h-[420px] object-top"
          />
        </div>

        <div className="mt-8 grid min-w-0 gap-4 md:grid-cols-2">
          {citations.cards.map((citation) => (
            <a
              key={citation.url}
              href={citation.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#225864]/12 bg-white p-5 transition hover:border-[#225864]/30 hover:bg-[#225864]/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#225864]/35"
              onClick={() => {
                captureProspectEvent("prospect_report_citation_clicked", {
                  slug: report.slug,
                  brand: report.brand,
                  url: citation.url,
                  source: citation.source,
                });
              }}
            >
              <div className="flex min-w-0 items-start justify-between gap-3">
                <p className="min-w-0 text-sm font-medium text-[#225864]">
                  {citation.source}
                </p>
                <ExternalLink
                  className="size-3.5 shrink-0 text-[#225864]/40 transition group-hover:text-[#225864]"
                  aria-hidden
                />
              </div>
              <p className="mt-2 text-sm font-medium leading-snug break-words text-[#11333c] text-balance">
                {citation.title}
              </p>
              <p className="mt-1 text-[11px] text-[#225864]/55">
                {citation.published}
              </p>
              <p className="mt-3 flex-1 text-xs leading-relaxed break-words text-[#5c6b73]">
                {citation.diagnosis}
              </p>
              <p className="mt-4 truncate font-mono text-[10px] text-[#225864]/45">
                {citation.url.replace(/^https?:\/\//, "")}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
