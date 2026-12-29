"use client";

import { ExternalLink } from "lucide-react";

import { captureProspectEvent } from "./capture";
import ScreenshotLightbox from "./ScreenshotLightbox";
import type { ProspectReport } from "./types";

type ProspectDissectedProps = {
  report: ProspectReport;
};

export default function ProspectDissected({ report }: ProspectDissectedProps) {
  const { dissected } = report;

  return (
    <section aria-labelledby="dissected-heading" className="min-w-0">
      <div className="min-w-0 px-6 py-10 md:px-12 md:py-14">
        <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
          Block 3
        </p>
        <h2
          id="dissected-heading"
          className="max-w-3xl text-2xl font-medium tracking-tight text-[#11333c] text-balance md:text-3xl"
        >
          {dissected.headline}
        </h2>
        <p className="mt-2 text-sm font-medium text-[#225864]">
          {dissected.eyebrow}
        </p>

        <blockquote className="mt-8 max-w-3xl border-l-2 border-[#225864]/25 pl-5">
          <p className="text-lg font-medium tracking-tight text-[#11333c] text-balance md:text-xl">
            “{dissected.prompt}”
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#5c6b73]">
            {dissected.whySelected}
          </p>
        </blockquote>

        <div className="mt-8 grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start">
          <ScreenshotLightbox
            shot={dissected.screenshot}
            priority
            imageClassName="max-h-[420px] object-top"
          />

          <aside className="min-w-0 overflow-hidden rounded-xl border border-[#225864]/12 bg-white p-5 md:p-6">
            <p className="font-mono text-[11px] tracking-wide text-[#225864]/55 uppercase">
              Who won the shortlist
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#5c6b73]">
              {dissected.whoWon}
            </p>
            <p className="mt-4 text-sm font-medium text-[#b42318]">
              {dissected.outcome}
            </p>
            <ul className="mt-4 flex min-w-0 flex-wrap gap-1.5">
              {dissected.whoWonFirms.map((firm) => (
                <li
                  key={firm}
                  className="max-w-full rounded-md border border-[#225864]/10 bg-[#F7F7F7] px-2 py-1 text-[11px] break-words text-[#2a3f44]"
                >
                  {firm}
                </li>
              ))}
            </ul>
            {dissected.outreachNote ? (
              <p className="mt-5 border-t border-[#225864]/10 pt-4 text-xs leading-relaxed text-[#5c6b73]">
                {dissected.outreachNote}
              </p>
            ) : null}
            {dissected.outreachScreenshot ? (
              <div className="mt-4">
                <ScreenshotLightbox
                  shot={dissected.outreachScreenshot}
                  imageClassName="max-h-[180px] object-top"
                />
              </div>
            ) : null}
          </aside>
        </div>

        <div className="mt-12">
          <h3 className="text-lg font-medium tracking-tight text-[#11333c]">
            The 3 exact third party citation URLs ChatGPT pulled from
          </h3>
          <div className="mt-5 grid min-w-0 gap-4 md:grid-cols-3">
            {dissected.citations.map((citation) => (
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

        <div className="mt-12 overflow-hidden rounded-2xl border border-amber-700/20 bg-amber-50/40">
          <div className="grid gap-6 p-5 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:items-start md:gap-8 md:p-7">
            <div>
              <p className="font-mono text-[11px] font-medium tracking-wide text-amber-800/70 uppercase">
                Entity split compounding the gap
              </p>
              <h3 className="mt-2 text-xl font-medium tracking-tight text-[#11333c]">
                {dissected.entitySplit.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5c6b73]">
                {dissected.entitySplit.body}
              </p>
              <p className="mt-4 text-xs font-medium text-amber-900/70">
                Prompt tested: “{dissected.entitySplit.prompt}”
              </p>
            </div>
            <ScreenshotLightbox
              shot={dissected.entitySplit.screenshot}
              imageClassName="max-h-[360px] object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
