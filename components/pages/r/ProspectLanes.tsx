import { cn } from "@/lib/utils";

import type { ProspectReport } from "./types";

type ProspectLanesProps = {
  report: ProspectReport;
};

function highlightClass(highlight: string | undefined): string {
  switch (highlight) {
    case "winnable":
      return "border-[#45ab8d]/35 bg-[#45ab8d]/[0.06]";
    case "proven":
      return "border-[#225864]/25 bg-[#225864]/[0.04]";
    case "priority":
      return "border-amber-700/25 bg-amber-50/40";
    default:
      return "border-[#225864]/12 bg-white";
  }
}

export default function ProspectLanes({ report }: ProspectLanesProps) {
  const { lanes } = report;

  return (
    <section
      aria-labelledby="lanes-heading"
      className="border-y border-[#225864]/12"
    >
      <div className="px-6 py-10 md:px-12 md:py-14">
        <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
          {lanes.eyebrow}
        </p>
        <h2
          id="lanes-heading"
          className="max-w-3xl text-2xl font-medium tracking-tight text-[#11333c] text-balance md:text-3xl"
        >
          {lanes.headline}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#5c6b73]">
          {lanes.intro}
        </p>

        <div className="mt-8 grid min-w-0 gap-4 lg:grid-cols-2">
          {lanes.items.map((lane, index) => (
            <article
              key={lane.id}
              className={cn(
                "min-w-0 overflow-hidden rounded-xl border p-5 md:p-6",
                highlightClass(lane.highlight),
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] tracking-wide text-[#225864]/55 uppercase">
                    Lane {index + 1}
                  </p>
                  <h3 className="mt-1 text-base font-medium tracking-tight text-[#11333c] text-balance md:text-lg">
                    {lane.name}
                  </h3>
                </div>
                <div className="text-right">
                  <p
                    className={cn(
                      "text-2xl font-medium tabular-nums",
                      lane.cxsearchAppearances === 0
                        ? "text-[#b42318]"
                        : "text-[#225864]",
                    )}
                  >
                    {lane.appearanceLabel}
                  </p>
                  <p className="text-[11px] text-[#5c6b73]">CxSearch</p>
                </div>
              </div>

              <p className="mt-3 inline-flex rounded-md border border-[#225864]/10 bg-white/70 px-2 py-1 text-[11px] font-medium text-[#225864]">
                {lane.winnability}
              </p>

              <div className="mt-4">
                <p className="text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
                  Top realistic peers
                </p>
                <ul className="mt-2 space-y-1.5">
                  {lane.peers.slice(0, 5).map((peer) => (
                    <li
                      key={peer.firm}
                      className="flex items-baseline justify-between gap-3 text-sm"
                    >
                      <span className="min-w-0 break-words text-[#2a3f44]">
                        {peer.firm}
                      </span>
                      <span className="shrink-0 tabular-nums text-[#5c6b73]">
                        {peer.count}/{peer.outOf}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-4 border-t border-[#225864]/10 pt-4 text-sm leading-relaxed text-[#5c6b73]">
                {lane.takeaway}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
