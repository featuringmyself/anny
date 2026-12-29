"use client";

import { useEffect, useRef } from "react";

import { captureProspectEvent } from "./capture";
import type { ProspectReport } from "./types";

type ProspectPeerMatrixProps = {
  report: ProspectReport;
};

const FIRM_KEYS = [
  { key: "cxsearch" as const, label: "CxSearch" },
  { key: "stantonChase" as const, label: "Stanton Chase" },
  { key: "emaPartners" as const, label: "EMA Partners" },
  { key: "boyden" as const, label: "Boyden" },
];

export default function ProspectPeerMatrix({
  report,
}: ProspectPeerMatrixProps) {
  const { peerMatrix, slug, brand } = report;
  const sectionRef = useRef<HTMLElement>(null);
  const fired = useRef(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || fired.current) return;
        fired.current = true;
        captureProspectEvent("prospect_report_matrix_viewed", { slug, brand });
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [slug, brand]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="matrix-heading"
      className="min-w-0"
    >
      <div className="px-6 py-10 md:px-12 md:py-14">
        <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
          {peerMatrix.eyebrow}
        </p>
        <h2
          id="matrix-heading"
          className="max-w-3xl text-2xl font-medium tracking-tight text-[#11333c] text-balance md:text-3xl"
        >
          {peerMatrix.headline}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#5c6b73]">
          {peerMatrix.intro}
        </p>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[#225864]/15 bg-[#11333c] p-5 text-white md:p-7">
          <p className="font-mono text-[11px] tracking-wide text-brand uppercase">
            {peerMatrix.paradox.headline}
          </p>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/70 md:text-[15px]">
            {peerMatrix.paradox.body}
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-4">
              <p className="text-3xl font-medium tabular-nums text-brand md:text-4xl">
                {peerMatrix.paradox.left.value}
              </p>
              <p className="mt-1 text-xs text-white/55">
                {peerMatrix.paradox.left.label}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-4">
              <p className="text-3xl font-medium tabular-nums text-white md:text-4xl">
                {peerMatrix.paradox.right.value}
              </p>
              <p className="mt-1 text-xs text-white/55">
                {peerMatrix.paradox.right.label}
              </p>
            </div>
          </div>
        </div>

        {/* Desktop table */}
        <div className="mt-8 hidden min-w-0 overflow-x-auto rounded-xl border border-[#225864]/12 lg:block">
          <table className="w-full min-w-[900px] border-collapse text-left text-sm">
            <thead className="bg-[#11333c] text-white">
              <tr>
                <th className="px-4 py-3.5 text-xs font-medium tracking-wide uppercase">
                  Dimension
                </th>
                {peerMatrix.firms.map((firm) => (
                  <th
                    key={firm}
                    className="px-4 py-3.5 text-xs font-medium tracking-wide uppercase"
                  >
                    {firm}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {peerMatrix.rows.map((row, index) => (
                <tr
                  key={row.dimension}
                  className={
                    index % 2 === 0 ? "bg-white" : "bg-[#F7F7F7]/80"
                  }
                >
                  <th className="align-top px-4 py-4 text-sm font-medium text-[#11333c]">
                    {row.dimension}
                  </th>
                  <td className="align-top px-4 py-4 text-[#b42318]">
                    {row.cxsearch}
                  </td>
                  <td className="align-top px-4 py-4 text-[#5c6b73]">
                    {row.stantonChase}
                  </td>
                  <td className="align-top px-4 py-4 text-[#5c6b73]">
                    {row.emaPartners}
                  </td>
                  <td className="align-top px-4 py-4 text-[#5c6b73]">
                    {row.boyden}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile stacked cards */}
        <div className="mt-8 space-y-4 lg:hidden">
          {peerMatrix.rows.map((row) => (
            <article
              key={row.dimension}
              className="overflow-hidden rounded-xl border border-[#225864]/12 bg-white"
            >
              <div className="border-b border-[#225864]/10 bg-[#11333c] px-4 py-3">
                <h3 className="text-sm font-medium text-white">
                  {row.dimension}
                </h3>
              </div>
              <dl className="divide-y divide-[#225864]/10">
                {FIRM_KEYS.map(({ key, label }) => (
                  <div key={key} className="px-4 py-3">
                    <dt className="text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
                      {label}
                    </dt>
                    <dd
                      className={`mt-1 text-sm leading-relaxed ${
                        key === "cxsearch" ? "text-[#b42318]" : "text-[#5c6b73]"
                      }`}
                    >
                      {row[key]}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
