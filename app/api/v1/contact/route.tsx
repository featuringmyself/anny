import { NextResponse } from "next/server";

import {
  attributionCaptureProperties,
  readAttribution,
} from "@/lib/attribution-server";
import {
  createSalesLeadFromInput,
  validateContactInput,
} from "@/lib/contact";
import {
  captureMarketingConversion,
  personlessProperties,
  readAnonymousDistinctId,
} from "@/lib/posthog-identity";
import { getPostHogClient } from "@/lib/posthog-server";

/**
 * JSON endpoint for the contact / sales form.
 * Prefer the `submitContact` Server Action from the UI; this route exists for
 * same-origin programmatic clients and keeps validation + persistence shared.
 */
export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Expected a JSON body." },
      { status: 400 },
    );
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json(
      { error: "Expected a JSON body." },
      { status: 400 },
    );
  }

  const record = body as Record<string, unknown>;
  const validated = validateContactInput(record);
  const anonymousDistinctId = readAnonymousDistinctId(record);

  if (!validated.ok) {
    return NextResponse.json({ error: validated.error }, { status: 400 });
  }

  try {
    const lead = await createSalesLeadFromInput(validated.data);

    const posthog = getPostHogClient();
    if (posthog) {
      captureMarketingConversion(posthog, {
        event: "contact_api_submitted",
        anonymousDistinctId,
        fallbackDistinctId: lead.id,
        person: {
          email: validated.data.email,
          name: validated.data.name,
          company: validated.data.company,
        },
        properties: {
          lead_id: lead.id,
          source: validated.data.source,
          has_website: Boolean(validated.data.website),
          has_message: Boolean(validated.data.message),
          ...attributionCaptureProperties(await readAttribution()),
        },
      });
      await posthog.flush();
    }

    return NextResponse.json({ message: "Thanks, we'll be in touch." });
  } catch (error) {
    console.error("[contact] failed to save sales lead", error);

    try {
      const posthog = getPostHogClient();
      if (posthog) {
        posthog.capture({
          distinctId: anonymousDistinctId,
          event: "contact_submission_failed",
          properties: personlessProperties({
            source: validated.data.source,
            error_type: error instanceof Error ? error.name : "UnknownError",
          }),
        });
        await posthog.flush();
      }
    } catch {
      // Never let PostHog errors affect the API response.
    }

    return NextResponse.json(
      { error: "We couldn't send that. Please try again." },
      { status: 500 },
    );
  }
}
