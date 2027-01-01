/**
 * BriefConfig: drop one file into `data/briefs/` and register it in `index.ts`
 * to publish a private prospect brief at `/r/[slug]`.
 *
 * Required surface: hero + metrics, walkthrough video, 5-act narrative,
 * prompt scoreboard, peer teardown matrix, live receipts, open corridors,
 * partner inputs, PostHog tracking (via slug/brand), and noindex metadata.
 */

export type BriefPromptStatus = "absent" | "named" | "named_lower" | "rank_1";

export type BriefPrompt = {
  id: string;
  category: string;
  prompt: string;
  engine: "chatgpt" | "bing";
  status: BriefPromptStatus;
  namedFirms: string[];
  note?: string;
};

export type BriefScreenshot = {
  src: string;
  alt: string;
  caption?: string;
};

export type BriefMetric = {
  value: string;
  label: string;
  tone?: "critical" | "warning" | "neutral" | "info";
};

export type BriefCostCard = {
  title: string;
  body: string;
};

/** One row in the peer teardown. `cells` align 1:1 with `peerMatrix.firms`. */
export type BriefPeerMatrixRow = {
  dimension: string;
  cells: string[];
};

export type BriefSiteReceipt = {
  title: string;
  detail: string;
};

export type BriefCorridor = {
  id: string;
  name: string;
  appearanceLabel: string;
  peers: string;
  takeaway: string;
  spotlight?: boolean;
};

export type BriefCitationCard = {
  source: string;
  title: string;
  published: string;
  url: string;
  diagnosis: string;
};

export type BriefPartnerInput = {
  title: string;
  body: string;
};

export type BriefConfig = {
  slug: string;
  brand: string;
  company: string;
  website: string;
  preparedFor: string;
  role: string;
  dateLabel: string;
  /** Public share / view URL opened by the walkthrough card. */
  videoEmbedUrl: string | null;
  /** Preferred destination when set; falls back to videoEmbedUrl. */
  videoFallbackUrl?: string | null;
  videoCaption?: string;
  videoHeading?: string;
  metaTitle: string;
  metaDescription: string;

  hero: {
    topLine: string;
    headline: string;
    subheadline: string;
    metrics: BriefMetric[];
  };

  outreach: {
    prompt: string;
    status: string;
    blindSpotTitle: string;
    blindSpotBody: string;
    firmsShown: string[];
    bingNote: string;
    screenshot: BriefScreenshot;
  };

  costs: {
    eyebrow: string;
    headline: string;
    cards: BriefCostCard[];
  };

  paradox: {
    eyebrow: string;
    headline: string;
    left: { firm: string; value: string; detail: string; outcome: string };
    right: { firm: string; value: string; detail: string; outcome: string };
    takeaway: string;
  };

  peerMatrix: {
    eyebrow: string;
    headline: string;
    /** Column headers (full names). */
    firms: string[];
    /** Optional short labels for mobile cards; defaults to `firms`. */
    firmLabels?: string[];
    rows: BriefPeerMatrixRow[];
  };

  receipts: {
    eyebrow: string;
    headline: string;
    items: BriefSiteReceipt[];
  };

  wedge: {
    eyebrow: string;
    headline: string;
    /** Lead phrase before insightBody, e.g. "Why Pharma was the only hit." */
    insightLead: string;
    insightBody: string;
    corridors: BriefCorridor[];
  };

  diy: {
    headline: string;
    body: string;
    prompt: string;
    screenshot: BriefScreenshot;
    cards: BriefCitationCard[];
  };

  close: {
    eyebrow: string;
    headline: string;
    intro: string;
    inputs: BriefPartnerInput[];
    ctaBody: string;
    ctaLabel: string;
    ctaUrl: string;
  };

  prompts: BriefPrompt[];
};

/** @deprecated Prefer BriefConfig. Kept as an alias for existing imports. */
export type ProspectReport = BriefConfig;
export type ProspectPrompt = BriefPrompt;
export type ProspectPromptStatus = BriefPromptStatus;
export type ScreenshotAsset = BriefScreenshot;
export type MetricChip = BriefMetric;
export type CostCard = BriefCostCard;
export type SiteReceipt = BriefSiteReceipt;
export type Corridor = BriefCorridor;
export type CitationCard = BriefCitationCard;
export type InternalInput = BriefPartnerInput;
