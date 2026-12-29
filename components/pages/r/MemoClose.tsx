"use client";

import Link from "next/link";

import { rt } from "@/components/pages/audits/report-theme";
import { Button } from "@/components/ui/button";

import { captureProspectEvent } from "./capture";
import type { ProspectReport } from "./types";

type MemoCloseProps = {
  report: ProspectReport;
};

export default function MemoClose({ report }: MemoCloseProps) {
  const { close } = report;

  return (
    <section aria-labelledby="close-heading">
      <div className="px-6 py-12 md:px-12 md:py-16">
        <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
          {close.eyebrow}
        </p>
        <h2
          id="close-heading"
          className="max-w-2xl text-2xl font-medium tracking-tight text-[#11333c] md:text-3xl"
        >
          {close.headline}
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#5c6b73]">
          {close.intro}
        </p>

        <ol className="mt-8 max-w-3xl space-y-3">
          {close.inputs.map((input, index) => (
            <li
              key={input.title}
              className="flex gap-4 rounded-xl border border-[#225864]/12 bg-white p-5"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#11333c] font-mono text-[11px] font-medium text-white">
                {index + 1}
              </span>
              <div className="min-w-0">
                <p className="font-medium text-[#11333c]">{input.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5c6b73]">
                  {input.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className={`${rt.dark} text-white`}>
        <div className="px-6 py-12 md:px-12 md:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-lg leading-relaxed text-white/75 text-balance md:text-xl">
              {close.ctaBody}
            </p>
            <div className="mt-8">
              <Button
                size="lg"
                className={`h-11 rounded-lg px-6 text-sm font-semibold ${rt.btnPrimary}`}
                render={
                  <Link
                    href={close.ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      captureProspectEvent("prospect_report_cta_clicked", {
                        slug: report.slug,
                        brand: report.brand,
                        destination: close.ctaUrl,
                      });
                    }}
                  />
                }
              >
                {close.ctaLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
