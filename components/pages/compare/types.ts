export type CompareRow = {
  label: string;
  dodox: string;
  competitor: string;
};

export type CompareParagraph =
  | string
  | {
      before: string;
      href: string;
      label: string;
      after: string;
    };

export type CompareSection = {
  id: string;
  heading: string;
  answer: string;
  paragraphs: readonly CompareParagraph[];
};

export type CompareSource = {
  label: string;
  href: string;
};

export type CompareFaq = {
  question: string;
  answer: string;
};

export type ComparePrice = {
  amount: string;
  note: string;
};

export type CompareContent = {
  slug: string;
  competitor: string;
  productName: string;
  title: string;
  description: string;
  headline: string;
  shortAnswer: string;
  prices: {
    dodox: ComparePrice;
    competitor: ComparePrice;
  };
  method: string;
  products: readonly { name: string; body: string }[];
  glance: readonly CompareRow[];
  matrix: readonly CompareRow[];
  sections: readonly CompareSection[];
  competitorBetter: readonly string[];
  pricingNote: string;
  pricing: readonly CompareRow[];
  pickDodox: readonly string[];
  pickCompetitor: readonly string[];
  useBoth: readonly string[];
  faqs: readonly CompareFaq[];
  sources: readonly CompareSource[];
};

export const COMPARE_CHECKED_ON = "20 December 2026";
export const COMPARE_CHECKED_ISO = "2026-12-20";
