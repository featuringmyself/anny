import type { ProspectReport } from "./types";

type ProspectOnSiteSeoProps = {
  report: ProspectReport;
};

export default function ProspectOnSiteSeo({ report }: ProspectOnSiteSeoProps) {
  const { onSiteSeo } = report;

  return (
    <section
      aria-labelledby="onsite-heading"
      className="border-y border-[#225864]/12 bg-[#F7F7F7]/60"
    >
      <div className="px-6 py-10 md:px-12 md:py-14">
        <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
          Block 4
        </p>
        <p className="text-sm font-medium text-[#225864]">{onSiteSeo.eyebrow}</p>
        <h2
          id="onsite-heading"
          className="mt-2 max-w-3xl text-2xl font-medium tracking-tight text-[#11333c] text-balance md:text-3xl"
        >
          {onSiteSeo.headline}
        </h2>
        <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-[#5c6b73] md:text-[15px]">
          {onSiteSeo.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
