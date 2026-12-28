"use server";

import {
  attributionCaptureProperties,
  readAttribution,
} from "@/lib/attribution-server";
import type { ContactFieldErrors } from "@/lib/contact";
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

export type ContactActionState = {
  status: "idle" | "success" | "error";
  message: string | null;
  fieldErrors?: ContactFieldErrors;
};

/**
 * Persists a sales lead from the Talk to sales form.
 * Pair with `useActionState` in the client form.
 */
export async function submitContact(
  _prev: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const validated = validateContactInput(Object.fromEntries(formData));
  const anonymousDistinctId = readAnonymousDistinctId(formData);

  if (!validated.ok) {
    return {
      status: "error",
      message: validated.error,
      fieldErrors: validated.fieldErrors,
    };
  }

  try {
    const lead = await createSalesLeadFromInput(validated.data);

    const posthog = getPostHogClient();
    if (posthog) {
      const attribution = await readAttribution();
      captureMarketingConversion(posthog, {
        event: "sales_demo_requested",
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
          ...attributionCaptureProperties(attribution),
        },
      });
      await posthog.flush();
    }

    return { status: "success", message: "Thanks, we'll be in touch." };
  } catch (error) {
    const cause = error instanceof Error ? error.message : String(error);
    console.error("[contact] failed to save sales lead:", cause, error);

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
      // Never let PostHog errors surface to the user
    }

    return {
      status: "error",
      message:
        process.env.NODE_ENV === "production"
          ? "We couldn't send that. Please try again."
          : `Couldn't save your details: ${cause}`,
    };
  }
}
