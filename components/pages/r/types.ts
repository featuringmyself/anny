export type ProspectPromptStatus = "absent" | "named" | "named_lower" | "rank_1";

export type ProspectPrompt = {
  id: string;
  category: string;
  prompt: string;
  engine: "chatgpt" | "bing";
  status: ProspectPromptStatus;
  /** Firms named in the answer (for drawer context). */
  namedFirms: string[];
  note?: string;
};

export type PeerFrequency = {
  name: string;
  count: number;
  total: number;
};

export type CitationCard = {
  source: string;
  title: string;
  published: string;
  url: string;
  diagnosis: string;
};

export type ScreenshotAsset = {
  src: string;
  alt: string;
  caption?: string;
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
  /** Optional Loom / YouTube / native embed URL. Null omits the video block. */
  videoEmbedUrl: string | null;
  videoCaption?: string;
  metaTitle: string;
  metaDescription: string;
  tally: {
    headline: string;
    summary: string[];
    stats: { label: string; value: string; tone?: "critical" | "warning" | "neutral" | "info" }[];
    peers: PeerFrequency[];
    bingNote: string;
  };
  dissected: {
    eyebrow: string;
    headline: string;
    prompt: string;
    whySelected: string;
    whoWon: string;
    whoWonFirms: string[];
    outcome: string;
    screenshot: ScreenshotAsset;
    outreachNote?: string;
    outreachScreenshot?: ScreenshotAsset;
    citations: CitationCard[];
    entitySplit: {
      headline: string;
      body: string;
      prompt: string;
      screenshot: ScreenshotAsset;
    };
  };
  onSiteSeo: {
    eyebrow: string;
    headline: string;
    paragraphs: string[];
  };
  calibration: {
    eyebrow: string;
    headline: string;
    intro: string;
    inputs: InternalInput[];
    ctaHeadline: string;
    ctaBody: string;
    ctaLabel: string;
    ctaUrl: string;
  };
  prompts: ProspectPrompt[];
};
