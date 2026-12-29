import ScreenshotLightbox from "./ScreenshotLightbox";
import type { ProspectReport } from "./types";

type ProspectOutreachProps = {
  report: ProspectReport;
};

export default function ProspectOutreach({ report }: ProspectOutreachProps) {
  const { outreach } = report;

  return (
    <section
      aria-labelledby="outreach-heading"
      className="border-b border-[#225864]/12 bg-[#F7F7F7]/50"
    >
      <div className="px-6 py-10 md:px-12 md:py-14">
        <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
          {outreach.eyebrow}
        </p>
        <h2
          id="outreach-heading"
          className="max-w-3xl text-2xl font-medium tracking-tight text-[#11333c] text-balance md:text-3xl"
        >
          {outreach.headline}
        </h2>

        <blockquote className="mt-8 max-w-3xl border-l-2 border-[#225864]/25 pl-5">
          <p className="text-lg font-medium tracking-tight text-[#11333c] text-balance md:text-xl">
            “{outreach.prompt}”
          </p>
          <p className="mt-3 text-sm font-medium text-[#b42318]">
            {outreach.status}
          </p>
        </blockquote>

        <div className="mt-8 grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start">
          <ScreenshotLightbox
            shot={outreach.screenshot}
            priority
            imageClassName="max-h-[420px] object-top"
          />
          <aside className="min-w-0 overflow-hidden rounded-xl border border-[#225864]/12 bg-white p-5 md:p-6">
            <p className="font-mono text-[11px] tracking-wide text-[#225864]/55 uppercase">
              Firms shown on ChatGPT
            </p>
            <ul className="mt-3 flex min-w-0 flex-wrap gap-1.5">
              {outreach.firmsShown.map((firm) => (
                <li
                  key={firm}
                  className="max-w-full rounded-md border border-[#225864]/10 bg-[#F7F7F7] px-2 py-1 text-[11px] break-words text-[#2a3f44]"
                >
                  {firm}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs font-medium text-amber-800">
              {outreach.bingNote}
            </p>
            <p className="mt-4 border-t border-[#225864]/10 pt-4 text-sm leading-relaxed text-[#5c6b73]">
              {outreach.whatHappened}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
