import type { BriefConfig } from "./types";
import { cxsearchBrief } from "./cxsearch";

/**
 * Registry of private prospect briefs.
 * To add a new brief: drop `data/briefs/<slug>.ts` exporting a BriefConfig,
 * then append it here. It becomes available at `/r/<slug>` automatically.
 */
const briefs: BriefConfig[] = [cxsearchBrief];

export function getAllBriefs(): BriefConfig[] {
  return briefs;
}

export function getBriefBySlug(slug: string): BriefConfig | undefined {
  return briefs.find((brief) => brief.slug === slug);
}

export function getBriefSlugs(): string[] {
  return briefs.map((brief) => brief.slug);
}

/** @deprecated Prefer getAllBriefs / getBriefBySlug / getBriefSlugs. */
export function getAllProspectReports(): BriefConfig[] {
  return getAllBriefs();
}

/** @deprecated Prefer getBriefBySlug. */
export function getProspectReportBySlug(
  slug: string,
): BriefConfig | undefined {
  return getBriefBySlug(slug);
}

/** @deprecated Prefer getBriefSlugs. */
export function getProspectReportSlugs(): string[] {
  return getBriefSlugs();
}

export type { BriefConfig } from "./types";
