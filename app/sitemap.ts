import type { MetadataRoute } from "next";

export const revalidate = 60;

import { getRoleSlugs } from "@/components/pages/careers/roles";
import { getIndexableCaseStudies } from "@/components/pages/case-studies/data";
import { COMPARE_CHECKED_ISO } from "@/components/pages/compare/types";
import { docArticles } from "@/components/pages/product/docs/articles";
import { AI_READINESS_DATE_MODIFIED } from "@/components/pages/tools/ai-readiness/seo";
import { getBlogSitemapEntries } from "@/lib/blog/content";
import { SITE_DATE_MODIFIED, SITE_URL } from "@/lib/site";

type SitemapRoute = {
  path: string;
  lastModified: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

/** Visible “Last updated” dates on legal pages. */
const LEGAL_LASTMOD = {
  privacy: "2026-10-09",
  terms: "2026-07-26",
  cookies: "2026-07-26",
  imprint: "2026-08-09",
} as const;

function parseLastModified(value?: string | null) {
  if (!value) return undefined;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const parsed = new Date(`${value}T00:00:00.000Z`);
    return Number.isNaN(parsed.getTime()) ? undefined : parsed;
  }
  if (/^\d{4}-\d{2}-\d{2}T/.test(value)) {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? undefined : parsed;
  }
  const utcDisplay = new Date(`${value} UTC`);
  if (!Number.isNaN(utcDisplay.getTime())) return utcDisplay;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return parsed;
}

function toLastModified(value?: string | null, fallback = SITE_DATE_MODIFIED) {
  return (
    parseLastModified(value) ??
    parseLastModified(fallback) ??
    new Date(SITE_DATE_MODIFIED)
  );
}

function latestLastModified(
  values: Array<string | null | undefined>,
  fallback = SITE_DATE_MODIFIED,
) {
  const times = values
    .map((value) => parseLastModified(value)?.getTime())
    .filter((time): time is number => time != null);
  if (!times.length) return toLastModified(fallback);
  return new Date(Math.max(...times));
}

function sitemapUrl(path: string) {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

const docsLastModified = latestLastModified(
  docArticles.map((article) => article.updatedAt),
);

const routes: SitemapRoute[] = [
  { path: "/", lastModified: SITE_DATE_MODIFIED, changeFrequency: "weekly", priority: 1 },
  { path: "/pricing", lastModified: SITE_DATE_MODIFIED, changeFrequency: "weekly", priority: 0.9 },
  { path: "/services", lastModified: SITE_DATE_MODIFIED, changeFrequency: "weekly", priority: 0.9 },
  { path: "/aeo-audit", lastModified: "2026-10-22", changeFrequency: "weekly", priority: 0.85 },
  { path: "/register", lastModified: SITE_DATE_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
  { path: "/faq", lastModified: SITE_DATE_MODIFIED, changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", lastModified: SITE_DATE_MODIFIED, changeFrequency: "monthly", priority: 0.6 },
  { path: "/docs", lastModified: SITE_DATE_MODIFIED, changeFrequency: "monthly", priority: 0.7 },
  { path: "/blog", lastModified: SITE_DATE_MODIFIED, changeFrequency: "weekly", priority: 0.8 },
  { path: "/changelog", lastModified: "2026-07-18", changeFrequency: "weekly", priority: 0.6 },
  { path: "/careers", lastModified: SITE_DATE_MODIFIED, changeFrequency: "monthly", priority: 0.5 },
  { path: "/ai-instructions", lastModified: SITE_DATE_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
  { path: "/tools", lastModified: "2026-09-13", changeFrequency: "monthly", priority: 0.7 },
  {
    path: "/tools/domain-rating-checker",
    lastModified: "2026-09-13",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/tools/ai-crawlability-checker",
    lastModified: "2026-09-13",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/tools/ai-readiness-checker",
    lastModified: AI_READINESS_DATE_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  { path: "/features/agencies", lastModified: SITE_DATE_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
  { path: "/agencies/offerings", lastModified: SITE_DATE_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
  { path: "/standings", lastModified: SITE_DATE_MODIFIED, changeFrequency: "weekly", priority: 0.85 },
  { path: "/features/chatgpt", lastModified: SITE_DATE_MODIFIED, changeFrequency: "monthly", priority: 0.7 },
  { path: "/features/gemini", lastModified: SITE_DATE_MODIFIED, changeFrequency: "monthly", priority: 0.7 },
  { path: "/features/ai-mode", lastModified: SITE_DATE_MODIFIED, changeFrequency: "monthly", priority: 0.7 },
  { path: "/compare/ahrefs", lastModified: COMPARE_CHECKED_ISO, changeFrequency: "monthly", priority: 0.7 },
  { path: "/compare/semrush", lastModified: COMPARE_CHECKED_ISO, changeFrequency: "monthly", priority: 0.7 },
  { path: "/compare/profound", lastModified: COMPARE_CHECKED_ISO, changeFrequency: "monthly", priority: 0.7 },
  { path: "/partnership/agencies", lastModified: SITE_DATE_MODIFIED, changeFrequency: "monthly", priority: 0.6 },
  { path: "/partnership/creators", lastModified: SITE_DATE_MODIFIED, changeFrequency: "monthly", priority: 0.6 },
  { path: "/partnership/media", lastModified: SITE_DATE_MODIFIED, changeFrequency: "monthly", priority: 0.6 },
  { path: "/privacy", lastModified: LEGAL_LASTMOD.privacy, changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", lastModified: LEGAL_LASTMOD.terms, changeFrequency: "yearly", priority: 0.3 },
  { path: "/cookies", lastModified: LEGAL_LASTMOD.cookies, changeFrequency: "yearly", priority: 0.3 },
  { path: "/imprint", lastModified: LEGAL_LASTMOD.imprint, changeFrequency: "yearly", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogPosts = await getBlogSitemapEntries();
  const blogLastModified = latestLastModified(
    blogPosts.map(
      (entry) => entry.updatedAt || entry._updatedAt || entry.publishedAt,
    ),
  );

  const staticEntries = routes.map(({ path, lastModified, changeFrequency, priority }) => ({
    url: sitemapUrl(path),
    lastModified:
      path === "/docs"
        ? docsLastModified
        : path === "/blog"
          ? blogLastModified
          : toLastModified(lastModified),
    changeFrequency,
    priority,
  }));

  const blogEntries = blogPosts.map((entry) => ({
    url: `${SITE_URL}${entry.href}`,
    lastModified: toLastModified(
      entry.updatedAt || entry._updatedAt || entry.publishedAt,
    ),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const careerEntries = getRoleSlugs().map((slug) => ({
    url: `${SITE_URL}/careers/${slug}`,
    lastModified: toLastModified(SITE_DATE_MODIFIED),
    changeFrequency: "monthly" as const,
    priority: 0.4,
  }));

  const caseStudyEntries = getIndexableCaseStudies().map((study) => ({
    url: `${SITE_URL}/case-studies/${study.slug}`,
    lastModified: toLastModified("2026-12-24"),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticEntries, ...blogEntries, ...careerEntries, ...caseStudyEntries];
}
