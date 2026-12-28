import { after, type NextRequest, NextResponse } from "next/server";

import type {
  LlmsTxtEvent,
  LlmsTxtResult,
} from "@/components/pages/tools/llms-txt/types";
import { domainInputSchema } from "@/lib/domain-input";
import { generateLlmsTxt, parseDomainParam } from "@/lib/llms-txt";
import { captureLlmsTxtGeneration } from "@/lib/llms-txt-analytics";
import { recordLlmsTxtLookup } from "@/lib/llms-txt-lookups";
import {
  readAnonymousDistinctIdFromHeaders,
  readPostHogSessionId,
} from "@/lib/posthog-identity";
import { isBlockedHost } from "@/lib/safe-fetch";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

type Outcome = LlmsTxtResult | { error: string };

export async function GET(request: NextRequest) {
  const domain = parseDomainParam(
    request.nextUrl.searchParams.get("domain") ?? undefined,
  );
  const source =
    request.nextUrl.searchParams.get("source") === "tool_page"
      ? "tool_page"
      : "api";
  const distinctId = readAnonymousDistinctIdFromHeaders(request.headers);
  const sessionId = readPostHogSessionId(request.headers);

  const track = (result: Outcome, { store }: { store: boolean }) => {
    after(async () => {
      if (store) {
        try {
          await recordLlmsTxtLookup(
            "error" in result
              ? { domain, origin: `https://${domain}`, error: result.error }
              : {
                  domain: result.domain,
                  origin: result.origin,
                  source: result.source,
                  urlsFound: result.urlsFound,
                  pagesIncluded: result.pagesIncluded,
                  sectionCount: result.sectionCount,
                  hasExistingLlms: Boolean(result.existingLlmsUrl),
                },
          );
        } catch (error) {
          console.error("[llms-txt-generator] failed to store lookup", error);
        }
      }
      try {
        await captureLlmsTxtGeneration({
          distinctId,
          sessionId,
          domain,
          result,
          source,
        });
      } catch {
        // Never let PostHog errors fail the lookup
      }
    });
  };

  if (!domain) {
    return NextResponse.json({ error: "Domain is required" }, { status: 400 });
  }

  const parsed = domainInputSchema.safeParse(domain);
  if (!parsed.success || isBlockedHost(parsed.data)) {
    const error = parsed.success
      ? "Enter a public website."
      : (parsed.error.issues[0]?.message ?? "Enter a valid domain.");
    track({ error }, { store: false });
    return NextResponse.json({ error }, { status: 400 });
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: LlmsTxtEvent) => {
        try {
          controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
        } catch {
          // The visitor left; keep generating so the lookup is still recorded.
        }
      };
      let outcome: Outcome | null = null;

      try {
        for await (const event of generateLlmsTxt(parsed.data)) {
          if (event.type === "result") outcome = event.result;
          else if (event.type === "error") outcome = { error: event.error };
          send(event);
        }
      } catch (error) {
        console.error("[llms-txt-generator] generation failed", error);
        const message =
          "Something went wrong while building the file. Try again.";
        outcome = { error: message };
        send({ type: "error", error: message });
      } finally {
        if (outcome) track(outcome, { store: true });
        try {
          controller.close();
        } catch {
          // Already closed by a cancelled request.
        }
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
