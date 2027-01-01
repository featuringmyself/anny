import type { MetadataRoute } from "next";

export const revalidate = 60;

import { getRoleSlugs } from "@/components/pages/careers/roles";
import { getIndexableCaseStudies } from "@/components/pages/case-studies/data";
import { getBlogSitemapEntries } from "@/lib/blog/content";
import { getDocSlugs } from "@/lib/docs/articles";
import { SITE_URL } from "@/lib/site";
import {
  getSitemapLastModifiedLookup,
  latestDate,
  parseSitemapDate,
} from "@/lib/sitemap-lastmod";

const routes: {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/pricing", changeFrequency: "weekly", priority: 0.9 },
  { path: "/services", changeFrequency: "weekly", priority: 0.9 },
  { path: "/aeo-audit", changeFrequency: "weekly", priority: 0.85 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.7 },
  { path: "/about", changeFrequency: "monthly", priority: 0.6 },
  { path: "/case-studies", changeFrequency: "monthly", priority: 0.75 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
  { path: "/docs", changeFrequency: "monthly", priority: 0.7 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/changelog", changeFrequency: "weekly", priority: 0.6 },
  { path: "/careers", changeFrequency: "monthly", priority: 0.5 },
  { path: "/ai-instructions", changeFrequency: "monthly", priority: 0.8 },
  { path: "/tools", changeFrequency: "monthly", priority: 0.7 },
  { path: "/tools/domain-rating-checker", changeFrequency: "monthly", priority: 0.7 },
  { path: "/tools/ai-crawlability-checker", changeFrequency: "monthly", priority: 0.7 },
  { path: "/tools/llms-txt-generator", changeFrequency: "monthly", priority: 0.7 },
  { path: "/tools/ai-readiness-checker", changeFrequency: "monthly", priority: 0.7 },
  { path: "/features/agencies", changeFrequency: "monthly", priority: 0.8 },
  { path: "/agencies", changeFrequency: "weekly", priority: 0.85 },
  { path: "/agencies/offerings", changeFrequency: "monthly", priority: 0.8 },
  { path: "/index/indian-b2b-saas", changeFrequency: "weekly", priority: 0.8 },
  { path: "/standings", changeFrequency: "weekly", priority: 0.85 },
  { path: "/features/chatgpt", changeFrequency: "monthly", priority: 0.7 },
  { path: "/features/gemini", changeFrequency: "monthly", priority: 0.7 },
  { path: "/features/ai-mode", changeFrequency: "monthly", priority: 0.7 },
  { path: "/compare/ahrefs", changeFrequency: "monthly", priority: 0.7 },
  { path: "/compare/semrush", changeFrequency: "monthly", priority: 0.7 },
  { path: "/compare/profound", changeFrequency: "monthly", priority: 0.7 },
  { path: "/partnership/agencies", changeFrequency: "monthly", priority: 0.6 },
  { path: "/partnership/creators", changeFrequency: "monthly", priority: 0.6 },
  { path: "/partnership/media", changeFrequency: "monthly", priority: 0.6 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  { path: "/cookies", changeFrequency: "yearly", priority: 0.3 },
  { path: "/imprint", changeFrequency: "yearly", priority: 0.3 },
];

function sitemapUrl(path: string) {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModifiedFor = getSitemapLastModifiedLookup();
  const blogPosts = await getBlogSitemapEntries();
  const blogPostDates = blogPosts.map((entry) =>
    parseSitemapDate(entry.updatedAt || entry._updatedAt || entry.publishedAt),
  );

  const staticEntries = routes.map(({ path, changeFrequency, priority }) => ({
    url: sitemapUrl(path),
    lastModified:
      path === "/blog"
        ? latestDate([lastModifiedFor("/blog"), ...blogPostDates])
        : lastModifiedFor(path),
    changeFrequency,
    priority,
  }));

  const blogEntries = blogPosts.map((entry) => ({
    url: `${SITE_URL}${entry.href}`,
    lastModified: parseSitemapDate(
      entry.updatedAt || entry._updatedAt || entry.publishedAt,
    ),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const careerEntries = getRoleSlugs().map((slug) => ({
    url: `${SITE_URL}/careers/${slug}`,
    lastModified: lastModifiedFor(`/careers/${slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.4,
  }));

  const caseStudyEntries = getIndexableCaseStudies().map((study) => ({
    url: `${SITE_URL}/case-studies/${study.slug}`,
    lastModified: lastModifiedFor(`/case-studies/${study.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const docEntries = getDocSlugs().map((slug) => ({
    url: `${SITE_URL}/docs/${slug}`,
    lastModified: lastModifiedFor(`/docs/${slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [
    ...staticEntries,
    ...blogEntries,
    ...careerEntries,
    ...caseStudyEntries,
    ...docEntries,
  ];
}
