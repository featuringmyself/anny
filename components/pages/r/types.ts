export type ProspectPromptStatus = "absent" | "named" | "named_lower" | "rank_1";

export type ProspectPrompt = {
  id: string;
  category: string;
  prompt: string;
  engine: "chatgpt" | "bing";
  status: ProspectPromptStatus;
  namedFirms: string[];
  note?: string;
};

export type ScreenshotAsset = {
  src: string;
  alt: string;
  caption?: string;
};

export type MetricChip = {
  value: string;
  label: string;
  tone?: "critical" | "warning" | "neutral" | "info";
};

export type CostCard = {
  title: string;
  body: string;
};

export type PeerMatrixRow = {
  dimension: string;
  cxsearch: string;
  stantonChase: string;
  emaPartners: string;
  boyden: string;
};

export type SiteReceipt = {
  title: string;
  detail: string;
};

export type Corridor = {
  id: string;
  name: string;
  appearanceLabel: string;
  peers: string;
  takeaway: string;
  spotlight?: boolean;
};

export type CitationCard = {
  source: string;
  title: string;
  published: string;
  url: string;
  diagnosis: string;
};

export type InternalInput = {
  title: string;
  body: string;
};

export type ProspectReport = {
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
    metrics: MetricChip[];
  };

  outreach: {
    prompt: string;
    status: string;
    blindSpotTitle: string;
    blindSpotBody: string;
    firmsShown: string[];
    bingNote: string;
    screenshot: ScreenshotAsset;
  };

  costs: {
    eyebrow: string;
    headline: string;
    cards: CostCard[];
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
    firms: string[];
    rows: PeerMatrixRow[];
  };

  receipts: {
    eyebrow: string;
    headline: string;
    items: SiteReceipt[];
  };

  wedge: {
    eyebrow: string;
    headline: string;
    pharmaInsight: string;
    corridors: Corridor[];
  };

  diy: {
    headline: string;
    body: string;
    prompt: string;
    screenshot: ScreenshotAsset;
    cards: CitationCard[];
  };

  close: {
    eyebrow: string;
    headline: string;
    intro: string;
    inputs: InternalInput[];
    ctaBody: string;
    ctaLabel: string;
    ctaUrl: string;
  };

  prompts: ProspectPrompt[];
};
