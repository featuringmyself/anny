import "server-only";

import type {
  LlmsStepId,
  LlmsTxtEvent,
  LlmsTxtResult,
} from "@/components/pages/tools/llms-txt/types";
import { domainInputSchema, parseDomainParam } from "@/lib/domain-input";
import {
  HTML_ACCEPT,
  isBlockedHost,
  isRealDocument,
  probe as probeUrl,
  type Probe,
} from "@/lib/safe-fetch";

export { parseDomainParam };

const USER_AGENT =
  "DodoxLlmsTxtGenerator/1.0 (+https://www.dodoxhq.com/tools/llms-txt-generator)";

const MAX_HTML_BYTES = 250_000;
const MAX_PAGE_BYTES = 120_000;
const MAX_TEXT_BYTES = 80_000;
const MAX_SITEMAP_BYTES = 600_000;
const MAX_CHILD_SITEMAPS = 3;
const MAX_PAGES = 30;
const MAX_MAIN_PAGES = 14;
const MAX_PER_GROUP = 5;
const MAX_PER_DOCS_GROUP = 10;
const MAX_OPTIONAL = 4;
const DOCS_GROUPS = new Set(["docs", "documentation", "api", "guides"]);
const PAGE_CONCURRENCY = 6;
const PAGE_TIMEOUT_MS = 5_000;
/** Stop fetching pages after this so the route finishes inside maxDuration. */
const PAGE_PHASE_DEADLINE_MS = 20_000;

const SKIP_EXTENSIONS =
  /\.(?:pdf|jpe?g|png|gif|webp|svg|ico|mp4|mp3|zip|gz|xml|json|txt|css|js)$/i;

const KEY_SEGMENTS = new Set([
  "pricing",
  "plans",
  "docs",
  "documentation",
  "about",
  "about-us",
  "product",
  "products",
  "features",
  "solutions",
  "use-cases",
  "customers",
  "case-studies",
  "integrations",
  "api",
  "guides",
  "faq",
  "contact",
  "blog",
  "resources",
  "services",
  "changelog",
  "security",
]);

const OPTIONAL_SEGMENTS = new Set([
  "privacy",
  "privacy-policy",
  "terms",
  "terms-of-service",
  "tos",
  "legal",
  "cookies",
  "cookie-policy",
  "imprint",
  "careers",
  "jobs",
  "press",
  "status",
  "sitemap",
  "login",
  "signin",
  "sign-in",
  "signup",
  "sign-up",
  "register",
]);

const NOISE_SEGMENTS = new Set([
  "tag",
  "tags",
  "category",
  "categories",
  "author",
  "authors",
  "page",
  "search",
  "cart",
  "checkout",
  "account",
  "wp-content",
  "wp-admin",
  "feed",
  "amp",
]);

const SECTION_LABELS: Record<string, string> = {
  docs: "Docs",
  documentation: "Docs",
  api: "API",
  guides: "Guides",
  product: "Product",
  products: "Products",
  features: "Features",
  solutions: "Solutions",
  "use-cases": "Use cases",
  customers: "Customers",
  "case-studies": "Case studies",
  integrations: "Integrations",
  blog: "Blog",
  resources: "Resources",
  services: "Services",
  compare: "Comparisons",
  vs: "Comparisons",
  tools: "Tools",
  help: "Help",
  support: "Help",
  learn: "Learn",
  changelog: "Changelog",
};

const SECTION_ORDER = [
  "Docs",
  "API",
  "Guides",
  "Product",
  "Products",
  "Features",
  "Solutions",
  "Use cases",
  "Integrations",
  "Services",
  "Customers",
  "Case studies",
  "Comparisons",
  "Tools",
  "Resources",
  "Learn",
  "Help",
  "Blog",
  "Changelog",
];

type PageMeta = {
  url: string;
  title: string;
  description: string;
  noindex: boolean;
};

type Candidate = {
  url: string;
  path: string;
  segments: string[];
  score: number;
  optional: boolean;
};

function step(
  id: LlmsStepId,
  status: "running" | "done",
  detail?: string,
): LlmsTxtEvent {
  return { type: "step", step: id, status, detail };
}

function probe(url: string, maxBytes: number, timeoutMs?: number) {
  return probeUrl(url, maxBytes, {
    userAgent: USER_AGENT,
    tag: "llms-txt-generator",
    timeoutMs,
  });
}

/** Some sites serve Markdown to agents unless HTML is explicitly preferred. */
function probeHtml(url: string, maxBytes: number, timeoutMs?: number) {
  return probeUrl(url, maxBytes, {
    userAgent: USER_AGENT,
    tag: "llms-txt-generator",
    accept: HTML_ACCEPT,
    timeoutMs,
  });
}

function decodeEntities(value: string) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) =>
      String.fromCodePoint(Number.parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_, dec: string) =>
      String.fromCodePoint(Number.parseInt(dec, 10)),
    )
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&amp;/g, "&");
}

function cleanText(value: string | undefined | null) {
  if (!value) return "";
  return decodeEntities(value.replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function truncate(value: string, max: number) {
  if (value.length <= max) return value;
  const cut = value.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > max * 0.6 ? lastSpace : max).trimEnd()}…`;
}

function parseAttributes(tag: string) {
  const attrs: Record<string, string> = {};
  const pattern = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'>]+))/g;
  for (const match of tag.matchAll(pattern)) {
    attrs[match[1].toLowerCase()] = match[3] ?? match[4] ?? match[5] ?? "";
  }
  return attrs;
}

function readHead(html: string) {
  const metas = new Map<string, string>();
  for (const match of html.matchAll(/<meta\b[^>]*>/gi)) {
    const attrs = parseAttributes(match[0]);
    const key = (attrs.name ?? attrs.property ?? "").toLowerCase();
    if (key && attrs.content !== undefined && !metas.has(key)) {
      metas.set(key, cleanText(attrs.content));
    }
  }

  const title = cleanText(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]);
  const h1 = cleanText(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]);
  const robots = metas.get("robots") ?? "";

  return {
    title,
    h1,
    description: metas.get("description") || metas.get("og:description") || "",
    ogTitle: metas.get("og:title") ?? "",
    siteName: metas.get("og:site_name") || metas.get("application-name") || "",
    noindex: /noindex/i.test(robots),
  };
}

function readLinks(html: string, base: string) {
  const links: string[] = [];
  for (const match of html.matchAll(/<a\b[^>]*>/gi)) {
    const href = parseAttributes(match[0]).href;
    if (!href || href.startsWith("#") || /^(?:mailto|tel|javascript):/i.test(href)) {
      continue;
    }
    try {
      links.push(new URL(decodeEntities(href), base).toString());
    } catch {
      // ignore malformed hrefs
    }
  }
  return links;
}

function readSitemapLocs(xml: string) {
  return [...xml.matchAll(/<loc>\s*(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?\s*<\/loc>/gi)]
    .map((match) => decodeEntities(match[1].trim()))
    .filter(Boolean);
}

function bareHost(hostname: string) {
  return hostname.toLowerCase().replace(/^www\./, "");
}

function normalizeUrl(raw: string, host: string) {
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    if (bareHost(url.hostname) !== host) return null;
    if (SKIP_EXTENSIONS.test(url.pathname)) return null;
    url.hash = "";
    url.search = "";
    const path = url.pathname.replace(/\/+$/, "") || "/";
    return { path, segments: path.split("/").filter(Boolean) };
  } catch {
    return null;
  }
}

const NON_ENGLISH_LOCALES = new Set([
  "de", "fr", "es", "it", "pt", "nl", "ja", "jp", "ko", "kr", "zh", "cn", "tw",
  "ru", "pl", "sv", "se", "da", "dk", "fi", "nb", "tr", "ar", "he", "cs",
  "hu", "ro", "uk", "ua", "id", "th", "vi", "el", "bg", "hr", "sk", "sl",
]);

function isLocalePrefix(segment: string) {
  const match = segment.toLowerCase().match(/^([a-z]{2})(?:[-_]([a-z]{2}))?$/);
  return Boolean(match && NON_ENGLISH_LOCALES.has(match[1]));
}

function rankCandidates(
  urls: string[],
  origin: string,
  homepageLinks: string[],
  homePrefix: string | null,
): Candidate[] {
  const host = bareHost(new URL(origin).hostname);
  const featured = new Set(
    homepageLinks
      .map((url) => normalizeUrl(url, host)?.path)
      .filter((path): path is string => Boolean(path)),
  );
  const seen = new Set<string>();
  const candidates: Candidate[] = [];

  for (const raw of [...homepageLinks, ...urls]) {
    const normalized = normalizeUrl(raw, host);
    if (!normalized || normalized.path === "/") continue;
    if (seen.has(normalized.path)) continue;
    seen.add(normalized.path);

    const { path } = normalized;
    // Sites that redirect / to a regional home (e.g. /in) prefix every key page with it.
    const segments =
      homePrefix && normalized.segments[0]?.toLowerCase() === homePrefix
        ? normalized.segments.slice(1)
        : normalized.segments;
    if (segments.length === 0) continue;
    const first = segments[0].toLowerCase();
    if (segments.some((segment) => NOISE_SEGMENTS.has(segment.toLowerCase()))) {
      continue;
    }
    // Locale-prefixed duplicates (e.g. /de/pricing) crowd out the main language.
    if (segments.length > 1 && isLocalePrefix(first)) continue;

    const optional = segments.some((segment) =>
      OPTIONAL_SEGMENTS.has(segment.toLowerCase()),
    );

    let score = 100 - segments.length * 18;
    if (featured.has(path)) score += 40;
    if (KEY_SEGMENTS.has(first)) score += segments.length === 1 ? 45 : 20;
    if (SECTION_LABELS[first]) score += 10;
    if (/\d{4,}/.test(path)) score -= 10;
    if (optional) score -= 60;

    candidates.push({
      url: `${origin}${path}`,
      path,
      segments,
      score,
      optional,
    });
  }

  return candidates.sort((a, b) => b.score - a.score || a.path.localeCompare(b.path));
}

function pickCandidates(ranked: Candidate[]) {
  const picked: Candidate[] = [];
  const perGroup = new Map<string, number>();
  let optionalCount = 0;

  for (const candidate of ranked) {
    if (picked.length >= MAX_PAGES) break;
    if (candidate.optional) {
      if (optionalCount >= MAX_OPTIONAL) continue;
      optionalCount += 1;
      picked.push(candidate);
      continue;
    }
    const group = candidate.segments.length > 1 ? candidate.segments[0].toLowerCase() : "";
    const count = perGroup.get(group) ?? 0;
    const cap = !group
      ? MAX_MAIN_PAGES
      : DOCS_GROUPS.has(group)
        ? MAX_PER_DOCS_GROUP
        : MAX_PER_GROUP;
    if (count >= cap) continue;
    perGroup.set(group, count + 1);
    picked.push(candidate);
  }

  return picked;
}

function humanizeSlug(path: string) {
  const last = path.split("/").filter(Boolean).pop() ?? path;
  const words = decodeURIComponent(last)
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[-_]+/g, " ")
    .trim();
  return words ? words.charAt(0).toUpperCase() + words.slice(1) : path;
}

const TITLE_SEPARATOR = /\s+[|–—·•:-]\s+/;

/** Drop site-name and section-name title parts and repeated parts ("Docs - Docs"). */
function cleanTitle(title: string, drop: string[]) {
  const parts = title.split(TITLE_SEPARATOR).map((part) => part.trim()).filter(Boolean);
  if (parts.length < 2) return title;
  const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");
  const blocked = new Set(drop.map(normalize).filter(Boolean));
  const seen = new Set<string>();
  const kept = parts.filter((part) => {
    const key = normalize(part) || part.toLowerCase();
    if (blocked.has(key) || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return kept.length > 0 ? kept.join(" - ") : parts[0];
}

function pickSiteName(
  head: ReturnType<typeof readHead>,
  domain: string,
) {
  if (head.siteName) return head.siteName;
  const label = bareHost(domain).split(".")[0] ?? domain;
  const parts = head.title.split(TITLE_SEPARATOR).map((part) => part.trim()).filter(Boolean);
  const match = parts.find((part) =>
    part.toLowerCase().replace(/[^a-z0-9]/g, "").includes(label.toLowerCase().replace(/[^a-z0-9]/g, "")),
  );
  if (match && match.length <= 40) return match;
  if (parts.length > 1) {
    const shortest = [...parts].sort((a, b) => a.length - b.length)[0];
    if (shortest && shortest.length <= 30) return shortest;
  }
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function markdownLinkText(value: string) {
  return value.replace(/\[/g, "(").replace(/\]/g, ")");
}

function sectionFor(candidate: Candidate) {
  if (candidate.optional) return "Optional";
  const first = candidate.segments[0]?.toLowerCase() ?? "";
  if (candidate.segments.length === 1 && !["docs", "documentation", "api", "blog", "changelog"].includes(first)) {
    return "Main pages";
  }
  return SECTION_LABELS[first] ?? humanizeSlug(first);
}

function buildContent({
  siteName,
  summary,
  entries,
}: {
  siteName: string;
  summary: string;
  entries: { candidate: Candidate; meta: PageMeta }[];
}) {
  const groups = new Map<string, string[]>();

  for (const { candidate, meta } of entries) {
    const section = sectionFor(candidate);
    const title = markdownLinkText(meta.title || humanizeSlug(candidate.path));
    const description = meta.description ? `: ${truncate(meta.description, 180)}` : "";
    const lines = groups.get(section) ?? [];
    lines.push(`- [${title}](${meta.url})${description}`);
    groups.set(section, lines);
  }

  // Merge tiny auto-labelled groups into "Main pages" to avoid one-link sections.
  for (const [section, lines] of [...groups]) {
    if (
      section !== "Main pages" &&
      section !== "Optional" &&
      !SECTION_ORDER.includes(section) &&
      lines.length < 2
    ) {
      groups.set("Main pages", [...(groups.get("Main pages") ?? []), ...lines]);
      groups.delete(section);
    }
  }

  const ordered = [...groups.keys()].sort((a, b) => {
    const rank = (name: string) => {
      if (name === "Main pages") return -1;
      if (name === "Optional") return 1_000;
      const index = SECTION_ORDER.indexOf(name);
      return index === -1 ? 500 : index;
    };
    return rank(a) - rank(b) || a.localeCompare(b);
  });

  const out = [`# ${siteName}`, "", `> ${summary}`, ""];
  for (const section of ordered) {
    out.push(`## ${section}`, "", ...(groups.get(section) ?? []), "");
  }

  return { content: `${out.join("\n").trimEnd()}\n`, sectionCount: ordered.length };
}

async function fetchPageMeta(
  candidate: Candidate,
  siteName: string,
  siteDescription: string,
  siteTitleParts: string[],
): Promise<PageMeta> {
  const result: Probe = await probeHtml(candidate.url, MAX_PAGE_BYTES, PAGE_TIMEOUT_MS);
  if (!result.ok || !result.html) {
    return { url: candidate.url, title: humanizeSlug(candidate.path), description: "", noindex: false };
  }
  const head = readHead(result.body);
  const rawTitle = head.title || head.ogTitle || head.h1;
  const first = candidate.segments[0] ?? "";
  const sectionNames =
    candidate.segments.length > 1
      ? [SECTION_LABELS[first.toLowerCase()] ?? "", humanizeSlug(first)]
      : [];
  const title =
    truncate(
      cleanTitle(rawTitle, [siteName, ...siteTitleParts, ...sectionNames]),
      90,
    ) || humanizeSlug(candidate.path);
  const repeated = [title, rawTitle, siteDescription].map((value) =>
    value.toLowerCase(),
  );
  const description = repeated.includes(head.description.toLowerCase())
    ? ""
    : head.description;
  return { url: candidate.url, title, description, noindex: head.noindex };
}

async function collectSitemapUrls(sitemapUrls: string[], host: string) {
  const roots = await Promise.all(
    sitemapUrls.slice(0, 2).map((url) => probe(url, MAX_SITEMAP_BYTES)),
  );
  const pageUrls: string[] = [];
  const children: string[] = [];

  for (const root of roots) {
    if (!isRealDocument(root, "xml")) continue;
    const locs = readSitemapLocs(root.body);
    if (/<sitemapindex/i.test(root.body)) children.push(...locs);
    else pageUrls.push(...locs);
  }

  if (children.length > 0) {
    const preferred = children
      .filter((url) => {
        try {
          return bareHost(new URL(url).hostname) === host && !/\.gz$/i.test(url);
        } catch {
          return false;
        }
      })
      .sort((a, b) => childPriority(a) - childPriority(b))
      .slice(0, MAX_CHILD_SITEMAPS);
    const fetched = await Promise.all(
      preferred.map((url) => probe(url, MAX_SITEMAP_BYTES)),
    );
    for (const child of fetched) {
      if (isRealDocument(child, "xml") && !/<sitemapindex/i.test(child.body)) {
        pageUrls.push(...readSitemapLocs(child.body));
      }
    }
  }

  return pageUrls;
}

function childPriority(url: string) {
  const lower = url.toLowerCase();
  if (/page|main|static|core|site/.test(lower)) return 0;
  if (/doc|product|feature|solution/.test(lower)) return 1;
  if (/post|blog|article/.test(lower)) return 2;
  if (/tag|category|author|image|video/.test(lower)) return 4;
  return 3;
}

export async function* generateLlmsTxt(
  input: string,
): AsyncGenerator<LlmsTxtEvent> {
  const parsed = domainInputSchema.safeParse(input);
  if (!parsed.success) {
    yield { type: "error", error: parsed.error.issues[0]?.message ?? "Enter a valid domain." };
    return;
  }
  if (isBlockedHost(parsed.data)) {
    yield { type: "error", error: "Enter a public website." };
    return;
  }

  const domain = parsed.data;
  const startOrigin = `https://${domain}`;

  yield step("homepage", "running", startOrigin);
  const robotsPromise = probe(`${startOrigin}/robots.txt`, MAX_TEXT_BYTES);
  const homepage = await probeHtml(`${startOrigin}/`, MAX_HTML_BYTES);
  const robots = await robotsPromise;

  if (homepage.status === 0 && robots.status === 0) {
    yield { type: "error", error: "Couldn’t reach that site. Try again in a moment." };
    return;
  }

  const origin = homepage.ok ? new URL(homepage.url).origin : startOrigin;
  const host = bareHost(new URL(origin).hostname);
  const existingPromise = probe(`${origin}/llms.txt`, MAX_TEXT_BYTES);
  const head = homepage.ok && homepage.html
    ? readHead(homepage.body)
    : readHead("");
  const siteName = pickSiteName(head, domain);
  yield step(
    "homepage",
    "done",
    homepage.ok ? head.title || origin : "Homepage unavailable, using other sources",
  );

  yield step("robots", "running", `${origin}/robots.txt`);
  const robotsPresent = isRealDocument(robots, "text");
  const declared = robotsPresent
    ? [...robots.body.matchAll(/^\s*sitemap\s*:\s*(\S+)/gim)].map((match) => match[1])
    : [];
  yield step(
    "robots",
    "done",
    !robotsPresent
      ? "No robots.txt found"
      : declared.length > 0
        ? `${declared.length} sitemap${declared.length === 1 ? "" : "s"} declared`
        : "No sitemap declared",
  );

  const sitemapCandidates = declared.length > 0
    ? declared
    : [`${origin}/sitemap.xml`, `${origin}/sitemap_index.xml`];
  yield step("sitemap", "running", sitemapCandidates[0]);
  const homepageLinks = homepage.ok && homepage.html
    ? readLinks(homepage.body, origin)
    : [];
  let urls = await collectSitemapUrls(sitemapCandidates, host);
  let source: LlmsTxtResult["source"] = "sitemap";
  if (urls.length === 0) {
    source = "homepage";
    urls = homepageLinks;
  }
  const homeSegments = homepage.ok
    ? new URL(homepage.url).pathname.split("/").filter(Boolean)
    : [];
  const homePrefix =
    homeSegments.length === 1 && /^[a-z]{2}(?:[-_][a-z]{2})?$/i.test(homeSegments[0])
      ? homeSegments[0].toLowerCase()
      : null;
  const ranked = rankCandidates(urls, origin, homepageLinks, homePrefix);
  yield step(
    "sitemap",
    "done",
    source === "sitemap"
      ? `${urls.length.toLocaleString("en-US")} URLs in sitemap`
      : `${declared.length > 0 ? "Sitemap unreadable" : "No sitemap"}, using ${ranked.length} homepage links`,
  );

  const picked = pickCandidates(ranked);
  const siteTitleParts = [
    host.split(".")[0] ?? "",
    ...head.title.split(TITLE_SEPARATOR).map((part) => part.trim()),
  ].filter(Boolean);
  yield step("pages", "running", `0/${picked.length}`);
  const startedPages = Date.now();
  const metas: PageMeta[] = [];

  for (let index = 0; index < picked.length; index += PAGE_CONCURRENCY) {
    const batch = picked.slice(index, index + PAGE_CONCURRENCY);
    if (Date.now() - startedPages > PAGE_PHASE_DEADLINE_MS) {
      metas.push(
        ...batch.map((candidate) => ({
          url: candidate.url,
          title: humanizeSlug(candidate.path),
          description: "",
          noindex: false,
        })),
      );
      continue;
    }
    metas.push(
      ...(await Promise.all(
        batch.map((candidate) =>
          fetchPageMeta(candidate, siteName, head.description, siteTitleParts),
        ),
      )),
    );
    yield step(
      "pages",
      "running",
      `${Math.min(index + batch.length, picked.length)}/${picked.length} · ${batch[batch.length - 1]?.path ?? ""}`,
    );
  }
  yield step("pages", "done", `${picked.length} pages read`);

  yield step("build", "running", "Grouping pages into sections");
  const entries = picked
    .map((candidate, index) => ({ candidate, meta: metas[index] }))
    .filter((entry) => entry.meta && !entry.meta.noindex);

  const summary = truncate(
    head.description || head.h1 || `${siteName} official website.`,
    280,
  );
  const { content, sectionCount } = buildContent({ siteName, summary, entries });

  const existing = await existingPromise;
  const existingLlmsUrl =
    isRealDocument(existing, "text") ? existing.url : null;

  yield step(
    "build",
    "done",
    `${entries.length} link${entries.length === 1 ? "" : "s"} in ${sectionCount} section${sectionCount === 1 ? "" : "s"}`,
  );

  yield {
    type: "result",
    result: {
      domain,
      origin,
      siteName,
      summary,
      content,
      source,
      urlsFound: urls.length,
      pagesIncluded: entries.length,
      sectionCount,
      existingLlmsUrl,
      generatedAt: new Date().toISOString(),
    },
  };
}
