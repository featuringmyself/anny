"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import posthog from "posthog-js";

import logoImg from "@/public/logo.png";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { IndustryIndex } from "@/data/indexes/types";

const CTA_URL = "https://cal.com/dodox/quick-chat";

type IndianB2bSaasIndexProps = {
  index: IndustryIndex;
};

function captureIndexEvent(
  event: string,
  properties?: Record<string, string | number | boolean | null | undefined>,
) {
  try {
    if (typeof window === "undefined") return;
    if (typeof posthog?.capture !== "function") return;
    posthog.capture(event, properties);
  } catch {
    // Never break the index for analytics.
  }
}

export default function IndianB2bSaasIndex({ index }: IndianB2bSaasIndexProps) {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const isEmpty = index.companies.length === 0;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return index.companies
      .filter((company) => {
        if (category !== "All" && company.category !== category) return false;
        if (!q) return true;
        return company.name.toLowerCase().includes(q);
      })
      .slice()
      .sort((a, b) => a.rank - b.rank);
  }, [index.companies, category, query]);

  return (
    <main className="min-w-0 overflow-x-hidden bg-[#FAFAF8]">
      <div className="flex items-center justify-between gap-4 border-b border-[#225864]/10 px-6 py-4 md:px-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#11333c] transition hover:opacity-80"
          aria-label="Dodox home"
        >
          <Image
            src={logoImg}
            alt=""
            width={22}
            height={22}
            className="size-[22px] object-contain"
            priority
          />
          <span className="text-lg font-medium tracking-tight">Dodox</span>
        </Link>
        <p className="text-right text-[11px] leading-snug text-[#5c6b73] sm:text-xs">
          Public Industry Index
        </p>
      </div>

      <section className="px-6 pt-12 pb-8 md:px-12 md:pt-16 md:pb-10">
        <p className="mb-3 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
          AI Visibility Leaderboard
        </p>
        <h1 className="max-w-3xl text-4xl font-medium tracking-tight text-[#11333c] text-balance md:text-5xl">
          {index.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5c6b73] text-balance md:text-lg">
          {index.subtitle}
        </p>
      </section>

      <section className="border-y border-[#225864]/12 bg-[#F7F7F7]/50 px-6 py-5 md:px-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex min-w-0 flex-wrap gap-2"
            role="tablist"
            aria-label="Category filters"
          >
            {index.categories.map((item) => {
              const active = item === category;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(item)}
                  className={cn(
                    "rounded-md border px-3 py-1.5 text-xs font-medium transition",
                    active
                      ? "border-[#11333c] bg-[#11333c] text-white"
                      : "border-[#225864]/15 bg-white text-[#11333c] hover:border-[#225864]/35",
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <label className="block w-full max-w-sm">
            <span className="sr-only">Search by company name</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by company name"
              className="w-full rounded-lg border border-[#225864]/15 bg-white px-3 py-2 text-sm text-[#11333c] outline-none placeholder:text-[#5c6b73]/70 focus:border-[#225864]/40 focus:ring-2 focus:ring-[#225864]/20"
            />
          </label>
        </div>
      </section>

      <section className="px-6 py-10 md:px-12 md:py-12">
        {isEmpty ? (
          <div className="mx-auto max-w-2xl rounded-2xl border border-[#225864]/15 bg-white px-6 py-14 text-center md:px-10">
            <p className="font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
              Benchmark status
            </p>
            <h2 className="mt-3 text-2xl font-medium tracking-tight text-[#11333c] text-balance md:text-3xl">
              {index.updatedLabel}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5c6b73] text-balance">
              This public leaderboard ships with a typed schema and UI ready for
              verified company rows. Live scores will land in{" "}
              <code className="rounded bg-[#F7F7F7] px-1.5 py-0.5 font-mono text-[11px] text-[#11333c]">
                data/indexes/indian-b2b-saas.json
              </code>{" "}
              once research finishes. No fabricated rankings are shown here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.length === 0 ? (
              <p className="rounded-xl border border-[#225864]/12 bg-white px-5 py-8 text-center text-sm text-[#5c6b73]">
                No companies match that filter.
              </p>
            ) : (
              filtered.map((company) => (
                <article
                  key={company.id}
                  className="grid gap-4 rounded-xl border border-[#225864]/12 bg-white p-5 md:grid-cols-[auto_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] md:items-center"
                >
                  <div className="flex size-11 items-center justify-center rounded-full bg-[#11333c] font-mono text-sm font-medium text-white">
                    #{company.rank}
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-base font-medium tracking-tight text-[#11333c]">
                      {company.name}
                    </h2>
                    <p className="mt-1 text-xs text-[#225864]/70">
                      {company.category}
                    </p>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-3 text-xs text-[#5c6b73]">
                      <span>Visibility score</span>
                      <span className="font-medium tabular-nums text-[#11333c]">
                        {company.visibilityScore}
                      </span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#225864]/10">
                      <div
                        className="h-full rounded-full bg-[#45ab8d]"
                        style={{
                          width: `${Math.max(0, Math.min(100, company.visibilityScore))}%`,
                        }}
                      />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
                      Top cited peers
                    </p>
                    <p className="mt-1 text-sm leading-snug text-[#5c6b73]">
                      {company.topCitedPeers.join(", ") || "None listed"}
                    </p>
                  </div>
                </article>
              ))
            )}
          </div>
        )}
      </section>

      <section className="bg-[#11333c] text-white">
        <div className="px-6 py-14 md:px-12 md:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-medium tracking-tight text-balance md:text-3xl">
              Want the full 18 prompt teardown for your brand?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70 text-balance">
              Book a quick call and we will map your ChatGPT, Bing, and
              Perplexity coverage the same way this index will rank the market.
            </p>
            <div className="mt-8">
              <Button
                size="lg"
                className="h-11 rounded-lg bg-[#45ab8d] px-6 text-sm font-semibold text-[#0c252c] hover:bg-[#3d9a7e]"
                render={
                  <Link
                    href={CTA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      captureIndexEvent("industry_index_cta_clicked", {
                        index: index.slug,
                        destination: CTA_URL,
                      });
                    }}
                  />
                }
              >
                Book a 15 minute call
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
