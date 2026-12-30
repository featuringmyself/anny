"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

import { captureProspectEvent } from "./capture";
import type { ProspectPrompt, ProspectPromptStatus } from "./types";

type PromptsDrawerProps = {
  slug: string;
  brand: string;
  prompts: ProspectPrompt[];
  heading?: string;
};

function statusLabel(status: ProspectPromptStatus): string {
  switch (status) {
    case "rank_1":
      return "Rank #1";
    case "named":
      return "Named";
    case "named_lower":
      return "Named (secondary)";
    default:
      return "Absent";
  }
}

function statusClass(status: ProspectPromptStatus): string {
  switch (status) {
    case "rank_1":
    case "named":
      return "text-[#225864]";
    case "named_lower":
      return "text-amber-700";
    default:
      return "text-[#b42318]";
  }
}

export default function PromptsDrawer({
  slug,
  brand,
  prompts,
  heading,
}: PromptsDrawerProps) {
  const [open, setOpen] = useState(false);
  const label = heading ?? "Inspect all live buyer prompts";

  return (
    <div className="border-t border-[#225864]/12">
      <button
        type="button"
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition hover:bg-[#225864]/[0.03] md:px-12"
        onClick={() => {
          const next = !open;
          setOpen(next);
          if (next) {
            captureProspectEvent("prospect_report_prompts_opened", {
              slug,
              brand,
            });
          }
        }}
      >
        <span className="text-sm font-medium text-[#225864]">{label}</span>
        <ChevronDown
          className={cn(
            "size-4 shrink-0 text-[#225864]/70 transition-transform duration-200",
            open && "rotate-180",
          )}
          aria-hidden
        />
      </button>

      {open ? (
        <div className="border-t border-[#225864]/10 bg-[#F7F7F7]/80 px-6 py-5 md:px-12 md:py-6">
          <ol className="space-y-3">
            {prompts.map((prompt, index) => (
              <li
                key={prompt.id}
                className="rounded-xl border border-[#225864]/10 bg-white px-4 py-3.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-mono text-[11px] tracking-wide text-[#225864]/55 uppercase">
                    {String(index + 1).padStart(2, "0")} · {prompt.category}
                  </p>
                  <p
                    className={cn(
                      "text-xs font-medium",
                      statusClass(prompt.status),
                    )}
                  >
                    {statusLabel(prompt.status)}
                  </p>
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#11333c] text-balance">
                  {prompt.prompt}
                </p>
                {prompt.note ? (
                  <p className="mt-1.5 text-xs text-amber-700">{prompt.note}</p>
                ) : null}
                <p className="mt-2 text-xs leading-relaxed text-[#5c6b73]">
                  Shortlist: {prompt.namedFirms.join(", ")}
                </p>
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </div>
  );
}
