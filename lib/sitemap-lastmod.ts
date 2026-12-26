import { SITE_DATE_MODIFIED } from "@/lib/site";

import {
  collectSitemapGitDates,
  gitAvailable,
  readCachedSitemapGitDates,
} from "./sitemap-git.mjs";

function parseDate(value?: string | null) {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export function getSitemapLastModifiedLookup() {
  const live = (
    gitAvailable() ? collectSitemapGitDates() : {}
  ) as Record<string, string>;
  const cached = readCachedSitemapGitDates() as Record<string, string>;
  const fallback = parseDate(SITE_DATE_MODIFIED) ?? new Date(SITE_DATE_MODIFIED);

  return (path: string) =>
    parseDate(live[path]) ?? parseDate(cached[path]) ?? fallback;
}

export function latestDate(dates: Array<Date | undefined>) {
  const times = dates
    .map((date) => date?.getTime())
    .filter((time): time is number => time != null);
  if (!times.length) {
    return parseDate(SITE_DATE_MODIFIED) ?? new Date(SITE_DATE_MODIFIED);
  }
  return new Date(Math.max(...times));
}

export function parseSitemapDate(value?: string | null, fallback?: Date) {
  return parseDate(value) ?? fallback ?? parseDate(SITE_DATE_MODIFIED) ?? new Date();
}
