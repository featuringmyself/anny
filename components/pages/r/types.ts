/**
 * Re-export brief types from the data registry so UI components can import
 * from a stable local path. Canonical schema lives in `data/briefs/types.ts`.
 */
export type {
  BriefConfig,
  BriefPrompt,
  BriefPromptStatus,
  BriefScreenshot,
  BriefMetric,
  BriefCostCard,
  BriefPeerMatrixRow,
  BriefSiteReceipt,
  BriefCorridor,
  BriefCitationCard,
  BriefPartnerInput,
  ProspectReport,
  ProspectPrompt,
  ProspectPromptStatus,
  ScreenshotAsset,
  MetricChip,
  CostCard,
  SiteReceipt,
  Corridor,
  CitationCard,
  InternalInput,
} from "@/data/briefs/types";
