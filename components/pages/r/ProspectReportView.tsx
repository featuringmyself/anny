import MemoClose from "./MemoClose";
import MemoCosts from "./MemoCosts";
import MemoHero from "./MemoHero";
import MemoParadox from "./MemoParadox";
import MemoWedge from "./MemoWedge";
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
    <main className="min-w-0 overflow-x-hidden bg-[#FAFAF8] pb-0">
      <ProspectTracking slug={report.slug} brand={report.brand} />
      <MemoHero report={report} />
      <ProspectVideo report={report} />
      <MemoCosts report={report} />
      <MemoParadox report={report} />
      <MemoWedge report={report} />
      <MemoClose report={report} />
    </main>
  );
}
