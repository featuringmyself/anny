"use client";

import { type ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import posthog from "posthog-js";
import {
  Check,
  Copy,
  Download,
  LoaderCircle,
  RotateCcw,
  TriangleAlert,
} from "lucide-react";

import { AI_CRAWL_PATH } from "@/components/pages/tools/ai-crawlability/seo";
import {
  LLMS_STEPS,
  type LlmsStepId,
  type LlmsTxtEvent,
  type LlmsTxtResult,
} from "@/components/pages/tools/llms-txt/types";
import { cn } from "@/lib/utils";

type StepState = {
  status: "pending" | "running" | "done";
  detail?: string;
};

type Steps = Record<LlmsStepId, StepState>;

function initialSteps(): Steps {
  return Object.fromEntries(
    LLMS_STEPS.map((step) => [step.id, { status: "pending" }]),
  ) as Steps;
}

function downloadFile(content: string, filename: string, type: string) {
  const blob = new Blob([content], { type: `${type};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

export function LlmsTxtGenerator({ domain }: { domain: string }) {
  const [attempt, setAttempt] = useState(0);
  const [steps, setSteps] = useState<Steps>(initialSteps);
  const [result, setResult] = useState<LlmsTxtResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [content, setContent] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const apply = (event: LlmsTxtEvent) => {
      if (event.type === "step") {
        setSteps((current) => ({
          ...current,
          [event.step]: { status: event.status, detail: event.detail },
        }));
      } else if (event.type === "result") {
        setResult(event.result);
        setContent(event.result.content);
      } else {
        setError(event.error);
      }
    };

    (async () => {
      try {
        const headers: Record<string, string> = {};
        const distinctId = posthog.get_distinct_id?.();
        const sessionId = posthog.get_session_id?.();
        if (distinctId) headers["x-posthog-distinct-id"] = distinctId;
        if (sessionId) headers["x-posthog-session-id"] = sessionId;

        const response = await fetch(
          `/api/v1/tools/llms-txt-generator?domain=${encodeURIComponent(domain)}&source=tool_page`,
          { signal: controller.signal, headers },
        );

        if (!response.ok || !response.body) {
          const body = (await response.json().catch(() => null)) as
            | { error?: string }
            | null;
          apply({
            type: "error",
            error: body?.error ?? "Couldn’t generate the file. Try again.",
          });
          return;
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let finished = false;

        while (true) {
          const { done, value } = await reader.read();
          buffer += decoder.decode(value, { stream: !done });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            if (!line.trim()) continue;
            const event = JSON.parse(line) as LlmsTxtEvent;
            if (event.type !== "step") finished = true;
            apply(event);
          }
          if (done) break;
        }

        if (!finished) {
          apply({
            type: "error",
            error: "The connection closed before the file was ready. Try again.",
          });
        }
      } catch (caught) {
        if (controller.signal.aborted) return;
        console.error("[llms-txt-generator]", caught);
        apply({
          type: "error",
          error: "Couldn’t generate the file. Try again.",
        });
      }
    })();

    return () => controller.abort();
  }, [domain, attempt]);

  const retry = () => {
    setSteps(initialSteps());
    setResult(null);
    setError(null);
    setContent("");
    setAttempt((value) => value + 1);
  };

  return (
    <section
      className="border-b border-zinc-200 bg-white"
      aria-live="polite"
      aria-busy={!result && !error}
    >
      <div className="mx-auto max-w-5xl px-6 py-14 md:px-10 md:py-16">
        {result ? (
          <LlmsTxtOutput
            result={result}
            content={content}
            onChange={setContent}
          />
        ) : (
          <LlmsTxtProgress
            domain={domain}
            steps={steps}
            error={error}
            onRetry={retry}
          />
        )}
      </div>
    </section>
  );
}

function LlmsTxtProgress({
  domain,
  steps,
  error,
  onRetry,
}: {
  domain: string;
  steps: Steps;
  error: string | null;
  onRetry: () => void;
}) {
  const doneCount = LLMS_STEPS.filter(
    (step) => steps[step.id].status === "done",
  ).length;
  const progressPct = Math.max(
    6,
    Math.round((doneCount / LLMS_STEPS.length) * 100),
  );

  if (error) {
    return (
      <div>
        <p className="flex items-center gap-2 text-sm font-medium text-red-600">
          <TriangleAlert className="size-4" aria-hidden />
          Couldn’t generate llms.txt for {domain}
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-medium tracking-tight text-zinc-900">
          {error}
        </h2>
        <p className="mt-3 max-w-md text-zinc-500">
          Confirm the domain is public and loads over HTTPS, then try again.
        </p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-6 inline-flex h-11 items-center gap-2 bg-[#2462ff] px-5 text-sm font-medium text-white transition-colors hover:bg-[#2462ff]/90"
        >
          <RotateCcw className="size-4" aria-hidden />
          Try again
        </button>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm font-medium text-[#2462ff]">
        Generating llms.txt · {domain}
      </p>
      <div
        className="mt-6 h-1.5 overflow-hidden rounded-full bg-zinc-100"
        role="progressbar"
        aria-valuenow={progressPct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Generation progress"
      >
        <div
          className="h-full rounded-full bg-[#2462ff] transition-all duration-500 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="mt-8 overflow-hidden rounded-md border border-zinc-800 bg-[#0c0c0e]">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5">
          <p className="font-mono text-[11px] text-zinc-400">
            {domain}/llms.txt
          </p>
          <p className="font-mono text-[11px] tabular-nums text-zinc-500">
            {doneCount}/{LLMS_STEPS.length}
          </p>
        </div>
        <ol className="space-y-2.5 px-4 py-5 font-mono text-[13px]">
          {LLMS_STEPS.map((step) => {
            const state = steps[step.id];
            return (
              <li key={step.id} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center">
                  {state.status === "done" ? (
                    <Check className="size-4 text-[#9dffd4]" aria-hidden />
                  ) : state.status === "running" ? (
                    <LoaderCircle
                      className="size-4 text-[#7ea1ff] motion-safe:animate-spin"
                      aria-hidden
                    />
                  ) : (
                    <span className="size-1.5 rounded-full bg-zinc-700" />
                  )}
                </span>
                <span className="min-w-0">
                  <span
                    className={cn(
                      state.status === "pending" ? "text-zinc-600" : "text-zinc-100",
                    )}
                  >
                    {step.label}
                  </span>
                  {state.detail ? (
                    <span className="block truncate text-xs text-zinc-500">
                      {state.detail}
                    </span>
                  ) : null}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="mt-4 text-sm text-zinc-500">
        Most sites finish in 5–25 seconds. Large sitemaps take longer.
      </p>
    </div>
  );
}

function LlmsTxtOutput({
  result,
  content,
  onChange,
}: {
  result: LlmsTxtResult;
  content: string;
  onChange: (value: string) => void;
}) {
  const [copied, setCopied] = useState(false);
  const edited = content !== result.content;

  const track = (format: "txt" | "md" | "copy") =>
    posthog.capture("llms_txt_downloaded", {
      domain: result.domain,
      format,
      edited,
    });

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-zinc-200 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-[#2462ff]">
            llms.txt ready · {result.domain}
          </p>
          <h2 className="mt-2 text-3xl font-medium tracking-tight text-zinc-900 md:text-4xl">
            Your llms.txt draft
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-500">
            Built from your {result.source === "sitemap" ? "sitemap" : "homepage links"}.
            Edit any line below, then download it and upload it to your site
            root.
          </p>
        </div>
        <dl className="grid grid-cols-3 gap-6 text-left md:text-right">
          <Stat
            label={result.source === "sitemap" ? "URLs found" : "Links found"}
            value={result.urlsFound}
          />
          <Stat label="Pages included" value={result.pagesIncluded} />
          <Stat label="Sections" value={result.sectionCount} />
        </dl>
      </div>

      {result.existingLlmsUrl ? (
        <div className="mt-6 flex items-start gap-3 border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
          <p>
            {result.domain} already publishes an llms.txt.{" "}
            <a
              href={result.existingLlmsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline underline-offset-2"
            >
              Compare it with this draft
            </a>{" "}
            before you replace it.
          </p>
        </div>
      ) : null}

      <div className="mt-8 overflow-hidden rounded-md border border-zinc-800 bg-[#0c0c0e] text-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5">
          <p className="font-mono text-[11px] text-zinc-400">
            llms.txt{edited ? " · edited" : ""}
          </p>
          <div className="flex flex-wrap items-center gap-1">
            {edited ? (
              <ToolbarButton onClick={() => onChange(result.content)}>
                <RotateCcw className="size-3.5" aria-hidden />
                Reset
              </ToolbarButton>
            ) : null}
            <ToolbarButton
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(content);
                  setCopied(true);
                  track("copy");
                  window.setTimeout(() => setCopied(false), 1600);
                } catch {
                  setCopied(false);
                }
              }}
            >
              {copied ? (
                <Check className="size-3.5" aria-hidden />
              ) : (
                <Copy className="size-3.5" aria-hidden />
              )}
              {copied ? "Copied" : "Copy"}
            </ToolbarButton>
          </div>
        </div>
        <label htmlFor="llms-txt-output" className="sr-only">
          Generated llms.txt (editable)
        </label>
        <textarea
          id="llms-txt-output"
          value={content}
          onChange={(event) => onChange(event.target.value)}
          spellCheck={false}
          rows={22}
          className="block min-h-80 w-full resize-y bg-transparent p-4 font-mono text-[12.5px] leading-relaxed text-zinc-200 outline-none"
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            downloadFile(content, "llms.txt", "text/plain");
            track("txt");
          }}
          className="inline-flex h-11 items-center gap-2 bg-[#2462ff] px-5 text-sm font-medium text-white transition-colors hover:bg-[#2462ff]/90"
        >
          <Download className="size-4" aria-hidden />
          Download llms.txt
        </button>
        <button
          type="button"
          onClick={() => {
            downloadFile(content, "llms.md", "text/markdown");
            track("md");
          }}
          className="inline-flex h-11 items-center gap-2 border border-zinc-300 bg-white px-5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
        >
          <Download className="size-4" aria-hidden />
          Download llms.md
        </button>
      </div>

      <div className="mt-8 flex flex-col gap-4 border border-zinc-200 bg-[#f6f7f4] px-6 py-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-900">
            Next: make sure AI crawlers can actually fetch {result.domain}
          </p>
          <p className="mt-1 text-sm text-zinc-500">
            llms.txt is optional. Crawl access for GPTBot, ClaudeBot, and
            PerplexityBot matters far more.
          </p>
        </div>
        <Link
          href={`${AI_CRAWL_PATH}?domain=${encodeURIComponent(result.domain)}`}
          className="inline-flex h-11 shrink-0 items-center justify-center bg-[#2462ff] px-5 text-sm font-medium text-white transition-colors hover:bg-[#2462ff]/90"
        >
          Check AI crawlability
        </Link>
      </div>

      <div className="mt-12 grid gap-8 border-t border-zinc-200 pt-10 md:grid-cols-3">
        <InstallStep
          index={1}
          title="Check the summary line"
          body="The line starting with > is what agents read first. Make it say what you do, for whom, and one proof point."
        />
        <InstallStep
          index={2}
          title="Upload to your site root"
          body={`Publish the file so it loads at ${result.origin}/llms.txt as plain text, not your app’s HTML.`}
        />
        <InstallStep
          index={3}
          title="Keep it current"
          body="Regenerate when you launch key pages or change pricing. Stale links send agents to 404s."
        />
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <dt className="text-xs font-medium tracking-wide text-zinc-400 uppercase">
        {label}
      </dt>
      <dd className="mt-1 text-2xl font-medium tabular-nums text-zinc-900">
        {value.toLocaleString("en-US")}
      </dd>
    </div>
  );
}

function ToolbarButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-[11px] font-medium tracking-wide text-[#9dffd4] uppercase transition-colors hover:bg-white/5"
    >
      {children}
    </button>
  );
}

function InstallStep({
  index,
  title,
  body,
}: {
  index: number;
  title: string;
  body: string;
}) {
  return (
    <div>
      <p className="text-sm font-medium tabular-nums text-zinc-400">
        Step {index}
      </p>
      <h3 className="mt-2 text-base font-medium text-zinc-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-500">{body}</p>
    </div>
  );
}
