import PatternStrip from "@/components/PatternStrip";

import ProspectCalibration from "./ProspectCalibration";
import ProspectCitations from "./ProspectCitations";
import ProspectDiy from "./ProspectDiy";
import ProspectHero from "./ProspectHero";
import ProspectLanes from "./ProspectLanes";
import ProspectOutreach from "./ProspectOutreach";
import ProspectPeerMatrix from "./ProspectPeerMatrix";
import ProspectSiteFindings from "./ProspectSiteFindings";
import ProspectTally from "./ProspectTally";
import ProspectTracking from "./ProspectTracking";
import ProspectVideo from "./ProspectVideo";
import type { ProspectReport } from "./types";

type ProspectReportViewProps = {
  report: ProspectReport;
};

export default function ProspectReportView({
  report,
}: ProspectReportViewProps) {
  return (
    <main className="min-w-0 overflow-x-hidden pb-0">
      <ProspectTracking slug={report.slug} brand={report.brand} />
      <aside className="border-b border-[#225864]/12 bg-[#11333c] px-6 py-2.5 text-center md:px-10">
        <p className="font-mono text-[11px] leading-relaxed tracking-wide text-white/50 uppercase">
          Private · outreach only · noindex
        </p>
      </aside>
      <ProspectHero report={report} />
      <ProspectOutreach report={report} />
      <ProspectTally report={report} />
      <ProspectVideo report={report} />
      <ProspectLanes report={report} />
      <PatternStrip />
      <ProspectPeerMatrix report={report} />
      <ProspectSiteFindings report={report} />
      <ProspectCitations report={report} />
      <ProspectDiy report={report} />
      <ProspectCalibration report={report} />
    </main>
  );
}
