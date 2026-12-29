"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { rt } from "@/components/pages/audits/report-theme";

import { captureProspectEvent } from "./capture";
import type { ProspectReport } from "./types";

type ProspectCalibrationProps = {
  report: ProspectReport;
};

export default function ProspectCalibration({
  report,
}: ProspectCalibrationProps) {
  const { calibration } = report;

  return (
    <section aria-labelledby="calibration-heading">
      <div className="px-6 py-10 md:px-12 md:py-14">
        <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
          Block 5
        </p>
        <p className="text-sm font-medium text-[#225864]">
          {calibration.eyebrow}
        </p>
        <h2
          id="calibration-heading"
          className="mt-2 max-w-3xl text-2xl font-medium tracking-tight text-[#11333c] text-balance md:text-3xl"
        >
          {calibration.headline}
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#5c6b73] md:text-[15px]">
          {calibration.intro}
        </p>

        <ol className="mt-8 max-w-3xl space-y-4">
          {calibration.inputs.map((input, index) => (
            <li
              key={input.title}
              className="flex gap-4 rounded-xl border border-[#225864]/12 bg-white p-5"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#11333c] font-mono text-xs font-medium text-white">
                {index + 1}
              </span>
              <div>
                <p className="font-medium text-[#11333c]">{input.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5c6b73]">
                  {input.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className={`${rt.dark} overflow-hidden text-white`}>
        <div className="grid items-center gap-8 px-6 py-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:gap-12 md:px-12 md:py-14">
          <div>
            <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-white/45 uppercase">
              Next step
            </p>
            <h3 className="max-w-xl text-2xl font-medium tracking-tight text-balance md:text-3xl">
              {calibration.ctaHeadline}
            </h3>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60">
              {calibration.ctaBody}
            </p>
            <div className="mt-8">
              <Button
                size="lg"
                className={`h-11 rounded-lg px-5 text-sm font-semibold ${rt.btnPrimary}`}
                render={
                  <Link
                    href={calibration.ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      captureProspectEvent("prospect_report_cta_clicked", {
                        slug: report.slug,
                        brand: report.brand,
                        destination: calibration.ctaUrl,
                      });
                    }}
                  />
                }
              >
                {calibration.ctaLabel}
              </Button>
            </div>
          </div>

          <aside className="rounded-2xl border border-white/12 bg-white/5 p-5 backdrop-blur-sm md:justify-self-end md:p-6">
            <p className="text-[11px] font-medium tracking-wide text-white/45 uppercase">
              What the call covers
            </p>
            <ul className="mt-3 space-y-2.5 text-sm text-white/75">
              <li className="flex gap-2">
                <span className="text-brand" aria-hidden>
                  ✓
                </span>
                Align on the three internal inputs
              </li>
              <li className="flex gap-2">
                <span className="text-brand" aria-hidden>
                  ✓
                </span>
                Decide live on Dodox&apos;s ₹5k full AI visibility audit
              </li>
              <li className="flex gap-2">
                <span className="text-brand" aria-hidden>
                  ✓
                </span>
                No pressure either way
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
