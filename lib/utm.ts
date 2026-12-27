/**
 * UTM tagging for links we place *outside* our own properties (social posts,
 * newsletters, partner placements, downloadable reports, ads).
 *
 * Never tag links between www.dodoxhq.com and app.dodoxhq.com: that overwrites
 * the visitor's real last-touch attribution. Use a CTA `source` instead.
 * Vocabulary + naming rules: docs/utm-conventions.md.
 */

export type UtmMedium =
  | "cpc"
  | "paid_social"
  | "display"
  | "social"
  | "email"
  | "newsletter"
  | "referral"
  | "partner"
  | "affiliate"
  | "pdf"
  | "video"
  | "community"
  | "outreach"
  | "qr";

export type UtmSource =
  | "google"
  | "bing"
  | "linkedin"
  | "x"
  | "facebook"
  | "instagram"
  | "reddit"
  | "youtube"
  | "hackernews"
  | "producthunt"
  | "newsletter"
  | "lifecycle_email"
  | "audit_report"
  | "readiness_report"
  | `partner_${string}`
  | `creator_${string}`;

export type UtmParams = {
  source: UtmSource;
  medium: UtmMedium;
  /** `yyyy_mm_topic`, e.g. `2026_12_ai_mode_launch`, or an evergreen asset id. */
  campaign: string;
  /** Creative / placement variant, e.g. `hero_cta`, `carousel_v2`. */
  content?: string;
  /** Paid search keyword. */
  term?: string;
};

/** Lowercase snake_case so `LinkedIn`, `linked-in` and `linkedin` don't split reports. */
export function normalizeUtmValue(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._]+/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "");
}

/** Append UTM params to an absolute URL. Existing UTM values are replaced. */
export function withUtm(url: string, params: UtmParams): string {
  const target = new URL(url);
  const entries: Array<[string, string | undefined]> = [
    ["utm_source", params.source],
    ["utm_medium", params.medium],
    ["utm_campaign", params.campaign],
    ["utm_content", params.content],
    ["utm_term", params.term],
  ];
  for (const [key, value] of entries) {
    const normalized = value ? normalizeUtmValue(value) : "";
    if (normalized) target.searchParams.set(key, normalized);
  }
  return target.toString();
}

/** Tag only when the link points at a dodoxhq.com host; leave third-party URLs alone. */
export function withUtmIfOwnSite(url: string, params: UtmParams): string {
  try {
    const host = new URL(url).hostname;
    if (host === "dodoxhq.com" || host.endsWith(".dodoxhq.com")) {
      return withUtm(url, params);
    }
  } catch {
    // Relative or malformed — caller should pass absolute URLs.
  }
  return url;
}
