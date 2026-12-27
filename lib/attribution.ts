/**
 * Marketing attribution shared by www.dodoxhq.com and app.dodoxhq.com.
 *
 * First + last non-direct touch live in the `dx_attr` cookie on `.dodoxhq.com`
 * so the product app can read what the marketing site saw (and vice versa).
 * Keep this file identical in `frontend/lib` and `anny-app/lib`.
 */

export const ATTRIBUTION_COOKIE = "dx_attr";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 180;
const MAX_VALUE_LENGTH = 200;
const ROOT_DOMAIN = "dodoxhq.com";

const UTM_KEYS = {
  utm_source: "source",
  utm_medium: "medium",
  utm_campaign: "campaign",
  utm_term: "term",
  utm_content: "content",
  utm_id: "id",
} as const;

/** Ordered: the first one present on the URL wins. */
const CLICK_ID_KEYS = [
  "gclid",
  "gbraid",
  "wbraid",
  "msclkid",
  "fbclid",
  "li_fat_id",
  "ttclid",
  "twclid",
] as const;

type ClickIdType = (typeof CLICK_ID_KEYS)[number];

const PASS_THROUGH_PARAMS = new Set<string>([
  ...CLICK_ID_KEYS,
  "ref",
  "via",
  "plan",
]);

/** Query params that must survive server redirects so attribution can read them. */
export function isAttributionParam(key: string): boolean {
  return key.startsWith("utm_") || PASS_THROUGH_PARAMS.has(key);
}

/** Copy attribution params from an incoming query onto a redirect target. */
export function withAttributionParams(
  target: URL,
  incoming: URLSearchParams | Record<string, string | string[] | undefined>,
): URL {
  const entries =
    incoming instanceof URLSearchParams
      ? [...incoming.entries()]
      : Object.entries(incoming).flatMap(([key, value]) =>
          (Array.isArray(value) ? value : [value])
            .filter((v): v is string => typeof v === "string")
            .map((v) => [key, v] as [string, string]),
        );
  for (const [key, value] of entries) {
    if (isAttributionParam(key) && !target.searchParams.has(key)) {
      target.searchParams.append(key, value);
    }
  }
  return target;
}

export type Channel =
  | "paid_search"
  | "paid_social"
  | "organic_search"
  | "organic_social"
  | "ai_assistant"
  | "email"
  | "referral"
  | "direct";

export type Touch = {
  source?: string;
  medium?: string;
  campaign?: string;
  term?: string;
  content?: string;
  id?: string;
  click_id?: string;
  click_id_type?: ClickIdType;
  ref?: string;
  referrer?: string;
  referring_domain?: string;
  landing_page?: string;
  channel: Channel;
  ts: string;
};

export type CtaTouch = {
  source: string;
  plan?: string;
  page?: string;
  ts: string;
};

export type AttributionState = {
  ft?: Touch;
  lt?: Touch;
  cta?: CtaTouch;
};

type FlatProps = Record<string, string>;

const AI_ASSISTANT_DOMAINS = [
  "chatgpt.com",
  "chat.openai.com",
  "openai.com",
  "perplexity.ai",
  "gemini.google.com",
  "bard.google.com",
  "claude.ai",
  "copilot.microsoft.com",
  "meta.ai",
  "grok.com",
  "deepseek.com",
  "chat.mistral.ai",
  "poe.com",
  "you.com",
  "phind.com",
];

const SEARCH_DOMAIN_PATTERNS = [
  /(^|\.)google\.[a-z.]+$/,
  /(^|\.)bing\.com$/,
  /(^|\.)duckduckgo\.com$/,
  /(^|\.)search\.yahoo\.com$/,
  /(^|\.)yandex\.[a-z.]+$/,
  /(^|\.)baidu\.com$/,
  /(^|\.)ecosia\.org$/,
  /(^|\.)search\.brave\.com$/,
  /(^|\.)naver\.com$/,
];

const SOCIAL_DOMAINS = [
  "facebook.com",
  "fb.com",
  "instagram.com",
  "linkedin.com",
  "lnkd.in",
  "t.co",
  "twitter.com",
  "x.com",
  "reddit.com",
  "youtube.com",
  "youtu.be",
  "tiktok.com",
  "pinterest.com",
  "threads.net",
  "quora.com",
  "news.ycombinator.com",
];

const SOCIAL_SOURCES = new Set([
  "facebook",
  "fb",
  "meta",
  "instagram",
  "ig",
  "linkedin",
  "twitter",
  "x",
  "reddit",
  "youtube",
  "tiktok",
  "pinterest",
  "threads",
  "quora",
  "hackernews",
]);

const AI_SOURCES = new Set([
  "chatgpt",
  "chatgpt.com",
  "openai",
  "perplexity",
  "perplexity.ai",
  "gemini",
  "claude",
  "claude.ai",
  "copilot",
  "grok",
  "deepseek",
  "meta_ai",
]);

/** Hops inside our own funnel (OAuth, hosted checkout) are not new touches. */
const IGNORED_REFERRER_DOMAINS = [
  ROOT_DOMAIN,
  "accounts.google.com",
  "dodopayments.com",
];

function matchesDomain(host: string, domain: string): boolean {
  return host === domain || host.endsWith(`.${domain}`);
}

function clean(value: string | null | undefined): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, MAX_VALUE_LENGTH);
}

function hostnameOf(url: string | undefined): string | undefined {
  if (!url) return undefined;
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return undefined;
  }
}

export function classifyChannel(touch: Omit<Touch, "channel" | "ts">): Channel {
  const source = touch.source?.toLowerCase();
  const medium = touch.medium?.toLowerCase();
  const domain = touch.referring_domain;

  const isAiDomain = (host: string) =>
    AI_ASSISTANT_DOMAINS.some((d) => matchesDomain(host, d));
  const isAi =
    (source && (AI_SOURCES.has(source) || isAiDomain(source))) ||
    (domain && isAiDomain(domain));
  const isSocial =
    (source && SOCIAL_SOURCES.has(source)) ||
    (domain && SOCIAL_DOMAINS.some((d) => matchesDomain(domain, d)));
  const isPaidMedium =
    medium !== undefined &&
    /(^|_)(cpc|ppc|paid|cpm|cpv|display|retargeting|ads?)($|_)/.test(medium);

  if (touch.click_id_type) {
    switch (touch.click_id_type) {
      case "gclid":
      case "gbraid":
      case "wbraid":
      case "msclkid":
        return "paid_search";
      case "fbclid":
        // Meta appends fbclid to organic link clicks too.
        return isPaidMedium ? "paid_social" : "organic_social";
      default:
        return "paid_social";
    }
  }
  if (isPaidMedium) return isSocial ? "paid_social" : "paid_search";
  if (isAi) return "ai_assistant";
  if (medium && /e-?mail|newsletter/.test(medium)) return "email";
  if (medium && /social/.test(medium)) return "organic_social";
  if (isSocial) return "organic_social";
  if (medium === "organic") return "organic_search";
  if (domain && SEARCH_DOMAIN_PATTERNS.some((p) => p.test(domain))) {
    return "organic_search";
  }
  if (source || domain || touch.ref) return "referral";
  return "direct";
}

/**
 * Build a touch from the current URL + referrer, or `null` when the visit is
 * direct / internal (no campaign params and no external referrer).
 */
export function touchFromLocation(
  href: string,
  referrer: string,
): { touch: Omit<Touch, "channel" | "ts">; isNewTouch: boolean } {
  const url = new URL(href);
  const params = url.searchParams;
  const touch: Omit<Touch, "channel" | "ts"> = {
    landing_page: clean(url.pathname),
  };

  for (const [param, key] of Object.entries(UTM_KEYS)) {
    // Lowercase so `LinkedIn` and `linkedin` don't split PostHog breakdowns.
    const value = clean(params.get(param))?.toLowerCase();
    if (value) touch[key] = value;
  }
  for (const key of CLICK_ID_KEYS) {
    const value = clean(params.get(key));
    if (value) {
      touch.click_id = value;
      touch.click_id_type = key;
      break;
    }
  }
  const ref = clean(params.get("ref") ?? params.get("via"));
  if (ref) touch.ref = ref;

  const referringDomain = hostnameOf(referrer);
  const ownHost = url.hostname.toLowerCase().replace(/^www\./, "");
  const externalReferrer =
    referringDomain !== undefined &&
    referringDomain !== ownHost &&
    !IGNORED_REFERRER_DOMAINS.some((d) => matchesDomain(referringDomain, d));
  if (externalReferrer) {
    touch.referrer = clean(referrer);
    touch.referring_domain = referringDomain;
  }

  const hasCampaign = Boolean(
    touch.source || touch.medium || touch.campaign || touch.click_id || touch.ref,
  );
  return { touch, isNewTouch: hasCampaign || externalReferrer };
}

/** Merge a page load into stored state (first touch once, last non-direct touch). */
export function applyTouch(
  state: AttributionState,
  href: string,
  referrer: string,
  now = new Date(),
): AttributionState {
  const { touch, isNewTouch } = touchFromLocation(href, referrer);
  const full: Touch = {
    ...touch,
    channel: classifyChannel(touch),
    ts: now.toISOString(),
  };
  const next: AttributionState = { ...state };
  if (!next.ft) next.ft = full;
  if (isNewTouch || !next.lt) next.lt = full;
  return next;
}

export function parseAttribution(raw: string | undefined | null): AttributionState {
  if (!raw) return {};
  try {
    let decoded = raw;
    try {
      decoded = decodeURIComponent(raw);
    } catch {
      // already decoded by the cookie reader
    }
    const parsed: unknown = JSON.parse(decoded);
    if (!parsed || typeof parsed !== "object") return {};
    const state = parsed as AttributionState;
    return {
      ft: isTouch(state.ft) ? state.ft : undefined,
      lt: isTouch(state.lt) ? state.lt : undefined,
      cta:
        state.cta && typeof state.cta.source === "string" ? state.cta : undefined,
    };
  } catch {
    return {};
  }
}

function isTouch(value: unknown): value is Touch {
  return (
    !!value &&
    typeof value === "object" &&
    typeof (value as Touch).channel === "string" &&
    typeof (value as Touch).ts === "string"
  );
}

const TOUCH_PROP_SUFFIXES = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "utm_id",
  "click_id",
  "click_id_type",
  "ref",
  "referrer",
  "referring_domain",
  "landing_page",
  "channel",
  "touch_at",
] as const;

/** Every super property `attributionProps` can emit (for unregistering stale ones). */
export const ATTRIBUTION_PROP_KEYS = (["first", "last"] as const).flatMap(
  (prefix) => TOUCH_PROP_SUFFIXES.map((suffix) => `${prefix}_${suffix}`),
);

function touchProps(prefix: "first" | "last", touch: Touch | undefined): FlatProps {
  if (!touch) return {};
  const props: Record<string, string | undefined> = {
    [`${prefix}_utm_source`]: touch.source,
    [`${prefix}_utm_medium`]: touch.medium,
    [`${prefix}_utm_campaign`]: touch.campaign,
    [`${prefix}_utm_term`]: touch.term,
    [`${prefix}_utm_content`]: touch.content,
    [`${prefix}_utm_id`]: touch.id,
    [`${prefix}_click_id`]: touch.click_id,
    [`${prefix}_click_id_type`]: touch.click_id_type,
    [`${prefix}_ref`]: touch.ref,
    [`${prefix}_referrer`]: touch.referrer,
    [`${prefix}_referring_domain`]: touch.referring_domain,
    [`${prefix}_landing_page`]: touch.landing_page,
    [`${prefix}_channel`]: touch.channel,
    [`${prefix}_touch_at`]: touch.ts,
  };
  return Object.fromEntries(
    Object.entries(props).filter((entry): entry is [string, string] =>
      Boolean(entry[1]),
    ),
  );
}

export function firstTouchProps(state: AttributionState): FlatProps {
  return touchProps("first", state.ft);
}

export function lastTouchProps(state: AttributionState): FlatProps {
  return touchProps("last", state.lt);
}

/** Flat `first_*` / `last_*` properties for events and super properties. */
export function attributionProps(state: AttributionState): FlatProps {
  return { ...firstTouchProps(state), ...lastTouchProps(state) };
}

/**
 * Compact `attr_*` keys for third-party metadata (Dodo checkout) so webhooks,
 * which have no browser cookies, can still attribute conversions.
 */
const METADATA_FIELDS: Array<[metaKey: string, propKey: string]> = [
  ["attr_ft_source", "first_utm_source"],
  ["attr_ft_medium", "first_utm_medium"],
  ["attr_ft_campaign", "first_utm_campaign"],
  ["attr_ft_channel", "first_channel"],
  ["attr_ft_referring_domain", "first_referring_domain"],
  ["attr_lt_source", "last_utm_source"],
  ["attr_lt_medium", "last_utm_medium"],
  ["attr_lt_campaign", "last_utm_campaign"],
  ["attr_lt_content", "last_utm_content"],
  ["attr_channel", "last_channel"],
  ["attr_lt_referring_domain", "last_referring_domain"],
  ["attr_click_id_type", "last_click_id_type"],
];

export function attributionMetadata(state: AttributionState): FlatProps {
  const props = attributionProps(state);
  const out: FlatProps = {};
  for (const [metaKey, propKey] of METADATA_FIELDS) {
    const value = props[propKey];
    if (value) out[metaKey] = value.slice(0, 100);
  }
  return out;
}

export function attributionFromMetadata(
  metadata: Record<string, string> | null | undefined,
): FlatProps {
  const out: FlatProps = {};
  if (!metadata) return out;
  for (const [metaKey, propKey] of METADATA_FIELDS) {
    const value = metadata[metaKey];
    if (typeof value === "string" && value) out[propKey] = value;
  }
  return out;
}

/* ------------------------------------------------------------------------ */
/* Browser-only helpers                                                      */
/* ------------------------------------------------------------------------ */

function cookieDomainAttr(hostname: string): string {
  return matchesDomain(hostname, ROOT_DOMAIN) ? `; Domain=.${ROOT_DOMAIN}` : "";
}

export function readAttributionCookie(): AttributionState {
  if (typeof document === "undefined") return {};
  const entry = document.cookie
    .split("; ")
    .find((part) => part.startsWith(`${ATTRIBUTION_COOKIE}=`));
  return parseAttribution(entry?.slice(ATTRIBUTION_COOKIE.length + 1));
}

function writeAttributionCookie(state: AttributionState) {
  if (typeof document === "undefined") return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie =
    `${ATTRIBUTION_COOKIE}=${encodeURIComponent(JSON.stringify(state))}` +
    `; Path=/; Max-Age=${COOKIE_MAX_AGE}; SameSite=Lax` +
    cookieDomainAttr(window.location.hostname) +
    secure;
}

/**
 * Record this page load as a touch and persist it. Returns flat props for
 * `posthog.register` so every client event carries acquisition context.
 */
export function syncAttribution(): FlatProps {
  if (typeof window === "undefined") return {};
  try {
    const next = applyTouch(
      readAttributionCookie(),
      window.location.href,
      document.referrer,
    );
    writeAttributionCookie(next);
    return attributionProps(next);
  } catch {
    return {};
  }
}

/** Remember the last register CTA so the product app can credit it at signup. */
export function recordCtaClick(source: string, plan?: string) {
  if (typeof window === "undefined") return;
  try {
    const state = readAttributionCookie();
    writeAttributionCookie({
      ...state,
      cta: {
        source: source.slice(0, MAX_VALUE_LENGTH),
        ...(plan ? { plan: plan.slice(0, MAX_VALUE_LENGTH) } : {}),
        page: window.location.pathname.slice(0, MAX_VALUE_LENGTH),
        ts: new Date().toISOString(),
      },
    });
  } catch {
    // Attribution must never block navigation.
  }
}
