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

export type PeerFrequency = {
  name: string;
  count: number;
  total: number;
};

export type ScreenshotAsset = {
  src: string;
  alt: string;
  caption?: string;
};

export type CitationCard = {
  source: string;
  title: string;
  published: string;
  url: string;
  diagnosis: string;
};

export type CommercialLane = {
  id: string;
  name: string;
  promptsTested: number;
  cxsearchAppearances: number;
  appearanceLabel: string;
  peers: { firm: string; count: number; outOf: number }[];
  takeaway: string;
  winnability: string;
  highlight?: "winnable" | "proven" | "priority";
};

export type PeerMatrixRow = {
  dimension: string;
  cxsearch: string;
  stantonChase: string;
  emaPartners: string;
  boyden: string;
};

export type SiteFinding = {
  title: string;
  detail: string;
};

export type DiyLoophole = {
  title: string;
  body: string;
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
  videoEmbedUrl: string | null;
  videoCaption?: string;
  metaTitle: string;
  metaDescription: string;
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
  };
  outreach: {
    eyebrow: string;
    headline: string;
    prompt: string;
    status: string;
    firmsShown: string[];
    bingNote: string;
    whatHappened: string;
    screenshot: ScreenshotAsset;
  };
  tally: {
    headline: string;
    summary: string[];
    stats: {
      label: string;
      value: string;
      tone?: "critical" | "warning" | "neutral" | "info";
    }[];
    peers: PeerFrequency[];
    bingNote: string;
  };
  lanes: {
    eyebrow: string;
    headline: string;
    intro: string;
    items: CommercialLane[];
  };
  peerMatrix: {
    eyebrow: string;
    headline: string;
    intro: string;
    firms: string[];
    rows: PeerMatrixRow[];
    paradox: {
      headline: string;
      body: string;
      left: { value: string; label: string };
      right: { value: string; label: string };
    };
  };
  siteFindings: {
    eyebrow: string;
    headline: string;
    intro: string;
    items: SiteFinding[];
  };
  citations: {
    eyebrow: string;
    headline: string;
    intro: string;
    prompt: string;
    screenshot: ScreenshotAsset;
    cards: CitationCard[];
  };
  diy: {
    eyebrow: string;
    headline: string;
    loopholes: DiyLoophole[];
  };
  winnable: {
    headline: string;
    body: string;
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
