import type { ProspectReport } from "../types";
import { cxsearchProspectReport } from "./cxsearch";

const reports: ProspectReport[] = [cxsearchProspectReport];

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
