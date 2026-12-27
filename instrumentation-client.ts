import posthog from "posthog-js";

import { ATTRIBUTION_PROP_KEYS, syncAttribution } from "@/lib/attribution";

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;

// Runs on every host (incl. dev) so first/last touch stay accurate.
const attribution = syncAttribution();

// Only initialize in production builds, never on localhost / `next dev`.
if (process.env.NODE_ENV === "production" && token) {
  posthog.init(token, {
    api_host: "/ingest",
    ui_host: "https://us.posthog.com",
    defaults: "2026-05-30",
    person_profiles: "identified_only",
    // Share anonymous id with product app on app.dodoxhq.com
    cross_subdomain_cookie: true,
    persistence: "localStorage+cookie",
    capture_exceptions: {
      capture_unhandled_errors: true,
      capture_unhandled_rejections: true,
      capture_console_errors: false,
    },
    feature_flag_request_timeout_ms: 10000,
    // Cover marketing + product hosts; also include the live host for previews.
    tracing_headers: [
      "www.dodoxhq.com",
      "anny.dodoxhq.com",
      "app.dodoxhq.com",
      "dodoxhq.com",
      ...(typeof window !== "undefined" ? [window.location.hostname] : []),
    ],
    loaded: (ph) => {
      const host = window.location.hostname;
      if (host === "localhost" || host === "127.0.0.1") {
        ph.opt_out_capturing();
      }
      for (const key of ATTRIBUTION_PROP_KEYS) {
        if (!(key in attribution)) ph.unregister(key);
      }
      ph.register(attribution);
    },
  });
} else if (process.env.NODE_ENV === "development" && !token) {
  console.error(
    "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured",
  );
}
