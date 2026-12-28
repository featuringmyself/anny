import "server-only";

import { cookies } from "next/headers";

import {
  ATTRIBUTION_COOKIE,
  attributionProps,
  firstTouchProps,
  lastTouchProps,
  parseAttribution,
  type AttributionState,
} from "@/lib/attribution";

/** Attribution captured client-side in the shared `.dodoxhq.com` cookie. */
export async function readAttribution(): Promise<AttributionState> {
  try {
    const jar = await cookies();
    return parseAttribution(jar.get(ATTRIBUTION_COOKIE)?.value);
  } catch {
    return {};
  }
}

/**
 * Event properties for conversion events: flat `first_*` / `last_*` plus
 * `$set_once` (first touch) and `$set` (last touch) person properties.
 * Only use on events for a person-processed distinct id.
 */
export function attributionCaptureProperties(
  state: AttributionState,
): Record<string, unknown> {
  const first = firstTouchProps(state);
  const last = lastTouchProps(state);
  return {
    ...attributionProps(state),
    ...(Object.keys(first).length ? { $set_once: first } : {}),
    ...(Object.keys(last).length ? { $set: last } : {}),
  };
}
