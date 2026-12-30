import type { ProspectReport } from "../types";
import { cxsearchProspectReport } from "./cxsearch";
import { engineers100xProspectReport } from "./engineers100x";

const reports: ProspectReport[] = [
  cxsearchProspectReport,
  engineers100xProspectReport,
];

export function getAllProspectReports(): ProspectReport[] {
  return reports;
}

export function getProspectReportBySlug(
  slug: string,
): ProspectReport | undefined {
  return reports.find((report) => report.slug === slug);
}

export function getProspectReportSlugs(): string[] {
  return reports.map((report) => report.slug);
}
