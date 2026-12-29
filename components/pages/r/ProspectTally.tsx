import { cn } from "@/lib/utils";

import PromptsDrawer from "./PromptsDrawer";
import type { ProspectReport } from "./types";

type ProspectTallyProps = {
  report: ProspectReport;
};

function toneClass(
  tone: "critical" | "warning" | "neutral" | "info" | undefined,
): string {
  switch (tone) {
    case "critical":
      return "text-[#b42318]";
    case "warning":
      return "text-amber-700";
    case "info":
      return "text-[#225864]";
    default:
      return "text-[#11333c]";
  }
}

export default function ProspectTally({ report }: ProspectTallyProps) {
  const { tally } = report;

  return (
    <section aria-labelledby="tally-heading">
      <div className="px-6 py-10 md:px-12 md:py-14">
        <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
          Executive tally
        </p>
        <h2
          id="tally-heading"
          className="text-2xl font-medium tracking-tight text-[#11333c] md:text-3xl"
        >
          {tally.headline}
        </h2>

        <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-[#5c6b73] md:text-[15px]">
          {tally.summary.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 border-y border-[#225864]/12 md:grid-cols-4">
        {tally.stats.map((stat, index) => (
          <div
            key={stat.label}
            className={cn(
              "px-6 py-6 md:px-8",
              index % 2 === 0 && "border-r border-[#225864]/12",
              index < 2 && "border-b border-[#225864]/12 md:border-b-0",
              index < tally.stats.length - 1 &&
                "md:border-r md:border-[#225864]/12",
            )}
          >
            <p
              className={cn(
                "text-3xl font-medium tracking-tight tabular-nums md:text-4xl",
                toneClass(stat.tone),
              )}
            >
              {stat.value}
            </p>
            <p className="mt-1.5 text-xs text-[#5c6b73]">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-px bg-[#225864]/12 sm:grid-cols-2 lg:grid-cols-3">
        {tally.peers.map((peer) => (
          <div key={peer.name} className="bg-white px-6 py-5 md:px-8">
            <p className="text-xs text-[#225864]/55">Peer frequency</p>
            <p className="mt-1 text-lg font-medium text-[#11333c]">
              {peer.name}
            </p>
            <p className="mt-1 text-sm tabular-nums text-[#5c6b73]">
              {peer.count}/{peer.total} ChatGPT shortlists
            </p>
          </div>
        ))}
      </div>

      <p className="border-t border-[#225864]/12 px-6 py-4 text-sm text-[#5c6b73] md:px-12">
        {tally.bingNote}
      </p>

      <PromptsDrawer
        slug={report.slug}
        brand={report.brand}
        prompts={report.prompts}
      />
    </section>
  );
}
