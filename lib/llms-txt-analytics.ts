import "server-only";

import { randomUUID } from "crypto";

import type { LlmsTxtResult } from "@/components/pages/tools/llms-txt/types";
import { personlessProperties } from "@/lib/posthog-identity";
import { getPostHogClient } from "@/lib/posthog-server";

type GenerateResult = LlmsTxtResult | { error: string };

const INPUT_ERRORS = new Set([
  "Enter a domain.",
  "Enter a valid domain.",
  "Enter a public website.",
]);

export async function captureLlmsTxtGeneration({
  distinctId,
  sessionId,
  domain,
  result,
  source,
}: {
  distinctId?: string;
  sessionId?: string;
  domain: string;
  result: GenerateResult;
  source: "tool_page" | "api";
}) {
  const posthog = getPostHogClient();
  if (!posthog) return;

  const success = !("error" in result);
  const id = distinctId || randomUUID();
  const eventProperties = {
    domain,
    source,
    ...(sessionId ? { $session_id: sessionId } : {}),
    ...(success
      ? {
          url_source: result.source,
          urls_found: result.urlsFound,
          pages_included: result.pagesIncluded,
          sections: result.sectionCount,
          has_existing_llms: Boolean(result.existingLlmsUrl),
        }
      : {
          error_type: INPUT_ERRORS.has(result.error)
            ? "invalid_domain"
            : "lookup_failed",
          error: result.error,
        }),
  };

  posthog.capture({
    distinctId: id,
    event: success ? "llms_txt_generated" : "llms_txt_generate_failed",
    properties: distinctId
      ? eventProperties
      : personlessProperties(eventProperties),
  });

  await posthog.flush();
}
