import indianB2bSaas from "./indian-b2b-saas.json";
import type { IndustryIndex } from "./types";

const indexes: IndustryIndex[] = [
  indianB2bSaas as IndustryIndex,
];

export function getIndustryIndex(slug: string): IndustryIndex | undefined {
  return indexes.find((entry) => entry.slug === slug);
}

export function getIndianB2bSaasIndex(): IndustryIndex {
  return indianB2bSaas as IndustryIndex;
}

export type { IndustryIndex, IndexCompany } from "./types";
