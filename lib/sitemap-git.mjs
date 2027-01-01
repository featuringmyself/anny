import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import sitemapSources from "./sitemap-sources.json" with { type: "json" };

const ROOT = process.cwd();
export const SITEMAP_GIT_DATES_PATH = path.join(ROOT, "lib/sitemap-git-dates.json");

function git(args) {
  return execFileSync("git", args, {
    cwd: ROOT,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }).trim();
}

export function gitAvailable() {
  try {
    return git(["rev-parse", "--is-inside-work-tree"]) === "true";
  } catch {
    return false;
  }
}

export function ensureFullGitHistory() {
  if (!gitAvailable()) return false;
  try {
    if (git(["rev-parse", "--is-shallow-repository"]) === "true") {
      execFileSync("git", ["fetch", "--unshallow"], {
        cwd: ROOT,
        stdio: "ignore",
      });
    }
  } catch {
    // Keep going with whatever history the build clone already has.
  }
  return gitAvailable();
}

function existingSources(sources) {
  return sources.filter((source) => existsSync(path.join(ROOT, source)));
}

export function gitLastModified(sources) {
  const paths = existingSources(sources);
  if (!paths.length || !gitAvailable()) return undefined;
  try {
    const stamp = git(["log", "-1", "--format=%cI", "--", ...paths]);
    if (!stamp) return undefined;
    const date = new Date(stamp);
    return Number.isNaN(date.getTime()) ? undefined : date;
  } catch {
    return undefined;
  }
}

function walkFiles(target, files = []) {
  if (!existsSync(target)) return files;
  const stats = statSync(target);
  if (stats.isFile()) {
    files.push(target);
    return files;
  }
  if (!stats.isDirectory()) return files;
  for (const entry of readdirSync(target)) {
    if (entry === "node_modules" || entry.startsWith(".")) continue;
    walkFiles(path.join(target, entry), files);
  }
  return files;
}

export function newestMtime(sources) {
  let latest = 0;
  for (const source of existingSources(sources)) {
    for (const file of walkFiles(path.join(ROOT, source))) {
      latest = Math.max(latest, statSync(file).mtimeMs);
    }
  }
  return latest ? new Date(latest) : undefined;
}

export function careerRoleSources() {
  return sitemapSources.careerRole;
}

export function caseStudySources(slug) {
  return [
    ...sitemapSources.caseStudy,
    `components/pages/case-studies/data/${slug}.ts`,
  ];
}

export function docArticleSources() {
  return ["app/docs/[slug]", "components/pages/docs", "lib/docs"];
}

export function staticSitemapSources() {
  return sitemapSources.static;
}

export function readCareerSlugs() {
  const file = path.join(ROOT, "components/pages/careers/roles.ts");
  if (!existsSync(file)) return [];
  return [...readFileSync(file, "utf8").matchAll(/slug:\s*"([^"]+)"/g)].map(
    (match) => match[1],
  );
}

export function readCaseStudySlugs() {
  const dir = path.join(ROOT, "components/pages/case-studies/data");
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((file) => file.endsWith(".ts") && file !== "index.ts")
    .map((file) => file.replace(/\.ts$/, ""));
}

export function readDocSlugs() {
  const file = path.join(ROOT, "lib/docs/articles.ts");
  if (!existsSync(file)) return [];
  return [...readFileSync(file, "utf8").matchAll(/slug:\s*"([^"]+)"/g)].map(
    (match) => match[1],
  );
}

export function collectSitemapGitDates({ includeMtime = false } = {}) {
  const dates = {};

  const record = (key, sources) => {
    const gitDate = gitLastModified(sources);
    const mtime = includeMtime ? newestMtime(sources) : undefined;
    const chosen =
      gitDate && mtime
        ? new Date(Math.max(gitDate.getTime(), mtime.getTime()))
        : (gitDate ?? mtime);
    if (chosen) dates[key] = chosen.toISOString();
  };

  for (const [route, sources] of Object.entries(sitemapSources.static)) {
    record(route, sources);
  }
  for (const slug of readCareerSlugs()) {
    record(`/careers/${slug}`, careerRoleSources());
  }
  for (const slug of readCaseStudySlugs()) {
    record(`/case-studies/${slug}`, caseStudySources(slug));
  }
  for (const slug of readDocSlugs()) {
    record(`/docs/${slug}`, docArticleSources());
  }

  return dates;
}

export function readCachedSitemapGitDates() {
  if (!existsSync(SITEMAP_GIT_DATES_PATH)) return {};
  try {
    return JSON.parse(readFileSync(SITEMAP_GIT_DATES_PATH, "utf8"));
  } catch {
    return {};
  }
}
