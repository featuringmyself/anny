export const LLMS_STEPS = [
  { id: "homepage", label: "Fetching homepage" },
  { id: "robots", label: "Reading robots.txt" },
  { id: "sitemap", label: "Parsing sitemap" },
  { id: "pages", label: "Reading pages" },
  { id: "build", label: "Building llms.txt" },
] as const;

export type LlmsStepId = (typeof LLMS_STEPS)[number]["id"];

export type LlmsTxtResult = {
  domain: string;
  origin: string;
  siteName: string;
  summary: string;
  content: string;
  source: "sitemap" | "homepage";
  urlsFound: number;
  pagesIncluded: number;
  sectionCount: number;
  existingLlmsUrl: string | null;
  generatedAt: string;
};

export type LlmsTxtEvent =
  | {
      type: "step";
      step: LlmsStepId;
      status: "running" | "done";
      detail?: string;
    }
  | { type: "result"; result: LlmsTxtResult }
  | { type: "error"; error: string };

export const LLMS_INPUT_ERRORS = [
  "Domain is required",
  "Enter a domain.",
  "Enter a valid domain.",
  "Enter a public website.",
] as const;
