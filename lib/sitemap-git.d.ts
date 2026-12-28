export const SITEMAP_GIT_DATES_PATH: string;

export function gitAvailable(): boolean;
export function ensureFullGitHistory(): boolean;
export function gitLastModified(sources: string[]): Date | undefined;
export function newestMtime(sources: string[]): Date | undefined;
export function careerRoleSources(): string[];
export function caseStudySources(slug: string): string[];
export function staticSitemapSources(): Record<string, string[]>;
export function readCareerSlugs(): string[];
export function readCaseStudySlugs(): string[];
export function collectSitemapGitDates(options?: {
  includeMtime?: boolean;
}): Record<string, string>;
export function readCachedSitemapGitDates(): Record<string, string>;
