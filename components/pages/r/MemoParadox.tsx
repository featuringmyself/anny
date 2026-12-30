"use client";

import { useEffect, useRef } from "react";

import { captureProspectEvent } from "./capture";
import ScreenshotLightbox from "./ScreenshotLightbox";
import type { ProspectReport } from "./types";

type MemoParadoxProps = {
  report: ProspectReport;
};

export default function MemoParadox({ report }: MemoParadoxProps) {
  const { paradox, peerMatrix, receipts, slug, brand } = report;
  const sectionRef = useRef<HTMLElement>(null);
  const fired = useRef(false);
  const firmLabels = peerMatrix.firmLabels ?? peerMatrix.firms;

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || fired.current) return;
        fired.current = true;
        captureProspectEvent("prospect_report_matrix_viewed", { slug, brand });
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [slug, brand]);

  return (
    <section ref={sectionRef} aria-labelledby="paradox-heading" className="min-w-0">
      <div className="px-6 py-12 md:px-12 md:py-16">
        <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
          {paradox.eyebrow}
        </p>
        <h2
          id="paradox-heading"
          className="max-w-2xl text-2xl font-medium tracking-tight text-[#11333c] md:text-3xl"
        >
          {paradox.headline}
        </h2>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[#225864]/15 bg-[#11333c] text-white">
          <div className="grid md:grid-cols-2">
            <div className="border-b border-white/10 p-6 md:border-r md:border-b-0 md:p-8">
              <p className="text-xs tracking-wide text-white/45 uppercase">
                {paradox.left.firm}
              </p>
              <p className="mt-3 text-5xl font-medium tracking-tight tabular-nums text-brand md:text-6xl">
                {paradox.left.value}
              </p>
              <p className="mt-2 text-sm text-white/60">{paradox.left.detail}</p>
              <p className="mt-4 text-sm font-medium text-[#b42318]">
                → {paradox.left.outcome}
              </p>
            </div>
            <div className="p-6 md:p-8">
              <p className="text-xs tracking-wide text-white/45 uppercase">
                {paradox.right.firm}
              </p>
              <p className="mt-3 text-5xl font-medium tracking-tight tabular-nums text-white md:text-6xl">
                {paradox.right.value}
              </p>
              <p className="mt-2 text-sm text-white/60">{paradox.right.detail}</p>
              <p className="mt-4 text-sm font-medium text-brand">
                → {paradox.right.outcome}
              </p>
            </div>
          </div>
          <div className="border-t border-white/10 px-6 py-5 md:px-8">
            <p className="max-w-3xl text-sm leading-relaxed text-white/70">
              {paradox.takeaway}
            </p>
          </div>
        </div>

        {paradox.screenshot ? (
          <div className="mt-8 max-w-3xl">
            <ScreenshotLightbox
              shot={paradox.screenshot}
              imageClassName="max-h-[360px] object-top"
            />
          </div>
        ) : null}

        <div className="mt-14">
          <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
            {peerMatrix.eyebrow}
          </p>
          <h3 className="max-w-2xl text-xl font-medium tracking-tight text-[#11333c] md:text-2xl">
            {peerMatrix.headline}
          </h3>

          <div className="mt-6 hidden min-w-0 overflow-x-auto rounded-xl border border-[#225864]/12 lg:block">
            <table className="w-full min-w-[860px] border-collapse text-left text-sm">
              <thead className="bg-[#11333c] text-white">
                <tr>
                  <th className="px-4 py-3 text-xs font-medium tracking-wide uppercase">
                    Dimension
                  </th>
                  {peerMatrix.firms.map((firm) => (
                    <th
                      key={firm}
                      className="px-4 py-3 text-xs font-medium tracking-wide uppercase"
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
                    className={index % 2 === 0 ? "bg-white" : "bg-[#F7F7F7]/80"}
                  >
                    <th className="align-top px-4 py-4 font-medium text-[#11333c]">
                      {row.dimension}
                    </th>
                    {row.cells.map((cell, cellIndex) => (
                      <td
                        key={`${row.dimension}-${cellIndex}`}
                        className={`align-top px-4 py-4 ${
                          cellIndex === 0 ? "text-[#b42318]" : "text-[#5c6b73]"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 space-y-3 lg:hidden">
            {peerMatrix.rows.map((row) => (
              <article
                key={row.dimension}
                className="overflow-hidden rounded-xl border border-[#225864]/12 bg-white"
              >
                <div className="bg-[#11333c] px-4 py-3">
                  <h4 className="text-sm font-medium text-white">
                    {row.dimension}
                  </h4>
                </div>
                <dl className="divide-y divide-[#225864]/10">
                  {firmLabels.map((label, cellIndex) => (
                    <div key={`${row.dimension}-${label}`} className="px-4 py-3">
                      <dt className="text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
                        {label}
                      </dt>
                      <dd
                        className={`mt-1 text-sm leading-relaxed ${
                          cellIndex === 0
                            ? "text-[#b42318]"
                            : "text-[#5c6b73]"
                        }`}
                      >
                        {row.cells[cellIndex] ?? ""}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
            {receipts.eyebrow}
          </p>
          <h3 className="max-w-2xl text-xl font-medium tracking-tight text-[#11333c] md:text-2xl">
            {receipts.headline}
          </h3>
          <ol className="mt-6 max-w-3xl space-y-3">
            {receipts.items.map((item, index) => (
              <li
                key={item.title}
                className="flex gap-4 rounded-xl border border-[#225864]/12 bg-white p-5"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#11333c] font-mono text-[11px] font-medium text-white">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <p className="font-medium text-[#11333c]">{item.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed break-words text-[#5c6b73]">
                    {item.detail}
                  </p>
                  {item.links?.length ? (
                    <ul className="mt-3 flex min-w-0 flex-wrap gap-x-4 gap-y-2">
                      {item.links.map((link) => (
                        <li key={link.url}>
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="break-all text-sm font-medium text-[#225864] underline decoration-[#225864]/30 underline-offset-2 transition hover:decoration-[#225864]"
                            onClick={() => {
                              captureProspectEvent(
                                "prospect_report_citation_clicked",
                                {
                                  slug,
                                  brand,
                                  url: link.url,
                                  source: link.label,
                                },
                              );
                            }}
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>

          {receipts.screenshot ? (
            <div className="mt-8 max-w-3xl">
              <ScreenshotLightbox
                shot={receipts.screenshot}
                imageClassName="max-h-[480px] object-top"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
