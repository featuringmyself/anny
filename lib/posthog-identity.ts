import "server-only";

import type { PostHog } from "posthog-node";

/** Distinct IDs PostHog silently rejects for person merges. */
const BLOCKED_DISTINCT_IDS = new Set([
  "",
  "null",
  "undefined",
  "none",
  "0",
  "anonymous",
  "guest",
  "distinct_id",
  "id",
  "email",
  "true",
  "false",
  "[object object]",
  "nan",
]);

/**
 * Read the browser anonymous distinct id from a form or JSON body.
 * Used to merge client journeys onto server-identified people via `$anon_distinct_id`.
 */
export function readAnonymousDistinctId(
  source: FormData | Record<string, unknown> | null | undefined,
): string | undefined {
  if (!source) return undefined;

  const raw =
    source instanceof FormData
      ? source.get("ph_distinct_id")
      : source.ph_distinct_id;

  if (typeof raw !== "string") return undefined;

  const value = raw.trim();
  if (!value || value.length > 200) return undefined;
  if (BLOCKED_DISTINCT_IDS.has(value.toLowerCase())) return undefined;

  return value;
}

export function readAnonymousDistinctIdFromHeaders(
  headers: Headers,
): string | undefined {
  const raw =
    headers.get("x-posthog-distinct-id") ??
    headers.get("X-POSTHOG-DISTINCT-ID");
  return readAnonymousDistinctId({ ph_distinct_id: raw ?? undefined });
}

export function readPostHogSessionId(headers: Headers): string | undefined {
  const raw =
    headers.get("x-posthog-session-id") ??
    headers.get("X-POSTHOG-SESSION-ID");
  if (typeof raw !== "string") return undefined;
  const value = raw.trim();
  if (!value || value.length > 200) return undefined;
  return value;
}

/** Person properties for identify(), optionally linking the browser anonymous id. */
export function identifyProperties(
  properties: Record<string, string | number | boolean | null | undefined>,
  anonymousDistinctId?: string,
): Record<string, string | number | boolean | null | undefined> {
  if (!anonymousDistinctId) return properties;
  return { ...properties, $anon_distinct_id: anonymousDistinctId };
}

type PersonFields = Record<string, string | number | boolean | null | undefined>;

/**
 * Capture a marketing conversion (lead, report unlock, paid audit) for a person.
 *
 * With a browser anon id we only `$set` person properties on it and never
 * `identify`: PostHog refuses to merge an already-identified person, so an
 * identify here would orphan the journey when the person later signs up in the
 * product app (which identifies with `$anon_distinct_id`). Without an anon id
 * (API callers, webhooks missing metadata) fall back to the record id.
 */
export function captureMarketingConversion(
  posthog: PostHog,
  opts: {
    event: string;
    anonymousDistinctId?: string;
    fallbackDistinctId: string;
    person: PersonFields;
    properties?: Record<string, unknown>;
  },
) {
  const person = Object.fromEntries(
    Object.entries(opts.person).filter(
      ([, value]) => value !== undefined && value !== null && value !== "",
    ),
  );
  const properties = opts.properties ?? {};

  if (opts.anonymousDistinctId) {
    const extraSet =
      properties.$set && typeof properties.$set === "object"
        ? (properties.$set as Record<string, unknown>)
        : {};
    posthog.capture({
      distinctId: opts.anonymousDistinctId,
      event: opts.event,
      properties: { ...properties, $set: { ...extraSet, ...person } },
    });
    return;
  }

  posthog.identify({ distinctId: opts.fallbackDistinctId, properties: person });
  posthog.capture({
    distinctId: opts.fallbackDistinctId,
    event: opts.event,
    properties,
  });
}

/** Properties for personless / anonymous server events (cheaper, no person profile). */
export function personlessProperties(
  properties: Record<string, string | number | boolean | null | undefined> = {},
): Record<string, string | number | boolean | null | undefined> {
  return {
    ...properties,
    $process_person_profile: false,
  };
}
