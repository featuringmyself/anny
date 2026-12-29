import posthog from "posthog-js";

/** Safely capture a PostHog event when the client SDK is available. */
export function captureProspectEvent(
  event: string,
  properties?: Record<string, string | number | boolean | null | undefined>,
): void {
  try {
    if (typeof window === "undefined") return;
    if (typeof posthog?.capture !== "function") return;
    posthog.capture(event, properties);
  } catch {
    // Never break the one pager for analytics.
  }
}
