/**
 * Schema for public industry indexes under `/index/[slug]`.
 *
 * Populate `companies` with verified research only.
 * When `companies` is empty the UI shows a Coming Soon state
 * (never fabricate live scores on a public page).
 */
export type IndexCompany = {
  /** Stable id / slug for the company row. */
  id: string;
  name: string;
  category: string;
  /** 0 to 100 visibility score across tracked prompts. */
  visibilityScore: number;
  /** Rank within this index (1 = highest). */
  rank: number;
  /** Peers most often cited alongside this brand. */
  topCitedPeers: string[];
  website?: string;
};

export type IndustryIndex = {
  slug: string;
  title: string;
  subtitle: string;
  updatedLabel: string;
  categories: string[];
  companies: IndexCompany[];
};
