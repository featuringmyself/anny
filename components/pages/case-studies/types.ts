export type CaseStudyFigure = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type CaseStudyMetric = {
  value: string;
  label: string;
  detail?: string;
  figure?: CaseStudyFigure;
};

export type CaseStudyStep = {
  title: string;
  body: string;
  bullets?: string[];
  figure?: CaseStudyFigure;
};

export type CaseStudyTable = {
  caption?: string;
  columns: string[];
  rows: string[][];
};

export type CaseStudySection = {
  eyebrow: string;
  heading: string;
  body: string[];
  table?: CaseStudyTable;
  note?: string;
};

export type CaseStudySeo = {
  title: string;
  description: string;
  index: boolean;
};

export type CaseStudyCta = {
  eyebrow?: string;
  heading: string;
  body: string[];
  label: string;
  href: string;
};

export type CaseStudy = {
  slug: string;
  company: string;
  website?: string;
  title: string;
  dek: string;
  category: string;
  lastUpdated: string;
  /** ISO date. Required when the study is indexable. */
  datePublished?: string;
  dateModified?: string;
  seo?: CaseStudySeo;
  intro?: string[];
  trackingNote?: string;
  headerMetrics?: CaseStudyMetric[];
  challenge: {
    heading: string;
    body: string[];
    bullets?: string[];
  };
  approach: {
    heading: string;
    intro: string[];
    steps: CaseStudyStep[];
  };
  results: {
    heading: string;
    intro: string[];
    metrics: CaseStudyMetric[];
    table?: CaseStudyTable;
    note?: string;
    hideMetricList?: boolean;
  };
  sections?: CaseStudySection[];
  closing: {
    heading: string;
    body: string[];
  };
  methodology?: {
    heading: string;
    body: string[];
  };
  cta?: CaseStudyCta;
};
