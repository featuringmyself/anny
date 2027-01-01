"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import posthog from "posthog-js";

import { brand } from "@/components/Home/brand";
import { Button } from "@/components/ui/button";
import type { IndustryIndex } from "@/data/indexes/types";
import { cn } from "@/lib/utils";

import chatgptLogo from "@/public/services/orbit/chatgpt.webp";
import geminiLogo from "@/public/services/orbit/gemini.webp";
import perplexityLogo from "@/public/services/orbit/perplexity.webp";

const CTA_URL = "https://cal.com/dodox/quick-chat";

const ENGINES = [
  { name: "ChatGPT", src: chatgptLogo },
  { name: "Perplexity", src: perplexityLogo },
  { name: "Gemini", src: geminiLogo },
] as const;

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
    <main className="flex flex-col gap-3 px-3 pb-3 sm:gap-4 sm:px-4 sm:pb-4">
      <header
        className="relative w-full overflow-hidden rounded-2xl bg-[#f6f7f4]"
        aria-labelledby="index-hero-heading"
      >
        <div
          className="pointer-events-none absolute inset-0 hidden lg:block"
          aria-hidden
        >
          <div className="absolute top-[-18%] right-[-10%] h-100 w-120 rounded-full bg-[#c5f247]/16 blur-[140px]" />
          <div className="absolute bottom-[-24%] left-[-12%] h-90 w-110 rounded-full bg-[#45ab8d]/12 blur-[140px]" />
        </div>

        <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 pt-16 text-center sm:pt-20 lg:pt-24">
          <p
            className="text-sm font-semibold tracking-[0.08em] uppercase"
            style={{ color: brand.tertiary }}
          >
            Public industry index
          </p>
          <h1
            id="index-hero-heading"
            className="mt-3 text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl"
            style={{ color: brand.tertiary }}
          >
            {index.title}
          </h1>
          <p
            className="mt-5 max-w-xl text-base leading-relaxed font-medium sm:text-lg"
            style={{ color: brand.body }}
          >
            {index.subtitle}
          </p>

          <ul
            className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-6"
            aria-label="Engines in this index"
          >
            {ENGINES.map((engine) => (
              <li
                key={engine.name}
                className="flex items-center gap-2 text-xs font-semibold text-zinc-600 sm:text-sm"
              >
                <Image
                  src={engine.src}
                  alt=""
                  width={28}
                  height={28}
                  className="size-5 object-contain sm:size-7"
                />
                {engine.name}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mt-10 grid grid-cols-2 border-t border-zinc-900/10 md:grid-cols-3">
          {[
            { value: "Q1 2027", label: "Live benchmark window" },
            { value: "18 prompts", label: "Buyer questions per brand" },
            { value: "0 scores", label: "Until verified research lands" },
          ].map((item, i) => (
            <div
              key={item.label}
              className={`px-3 py-5 text-center sm:px-5 sm:py-6 ${
                i < 2 ? "border-b border-zinc-900/10 md:border-b-0" : ""
              } ${i === 0 ? "border-r border-zinc-900/10" : ""} ${
                i === 1 ? "md:border-r md:border-zinc-900/10" : ""
              }`}
            >
              <p
                className="text-base font-bold tracking-tight sm:text-lg"
                style={{ color: brand.tertiary }}
              >
                {item.value}
              </p>
              <p className="mt-1 text-[11px] font-medium text-zinc-500 sm:text-xs">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </header>

      <section
        className="w-full rounded-2xl bg-white py-8 sm:py-10"
        aria-label="Filter and search"
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 lg:flex-row lg:items-center lg:justify-between">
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
                    "rounded-lg border px-3 py-1.5 text-xs font-semibold transition",
                    active
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-zinc-900/15 bg-[#f6f7f4] text-zinc-800 hover:border-zinc-900/40",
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
              className="h-11 w-full rounded-lg border border-zinc-900/15 bg-[#f6f7f4] px-3 text-sm font-medium text-zinc-900 outline-none placeholder:text-zinc-500 focus:border-zinc-900/40 focus:ring-2 focus:ring-zinc-900/10"
            />
          </label>
        </div>
      </section>

      <section
        className="w-full rounded-2xl bg-white py-10 sm:py-16"
        aria-labelledby="index-board-heading"
      >
        <h2 id="index-board-heading" className="sr-only">
          Leaderboard
        </h2>
        <div className="mx-auto max-w-5xl px-6">
          {isEmpty ? (
            <div
              className="rounded-2xl border px-6 py-14 text-center sm:px-10"
              style={{
                backgroundColor: brand.cream,
                borderColor: `${brand.ink}14`,
              }}
            >
              <p
                className="text-xs font-bold tracking-[0.08em] uppercase"
                style={{ color: brand.tertiary }}
              >
                Benchmark status
              </p>
              <p
                className="mt-3 text-2xl font-bold tracking-tight text-balance sm:text-3xl"
                style={{ color: brand.tertiary }}
              >
                {index.updatedLabel}
              </p>
              <p
                className="mx-auto mt-4 max-w-lg text-sm font-medium leading-relaxed sm:text-base"
                style={{ color: brand.body }}
              >
                Verified company rows will appear here after the live research
                pass. No estimated scores are shown on this page.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.length === 0 ? (
                <p
                  className="rounded-2xl border px-5 py-10 text-center text-sm font-medium"
                  style={{
                    backgroundColor: brand.cream,
                    borderColor: `${brand.ink}14`,
                    color: brand.body,
                  }}
                >
                  No companies match that filter.
                </p>
              ) : (
                filtered.map((company) => (
                  <article
                    key={company.id}
                    className="grid gap-4 rounded-2xl border p-5 md:grid-cols-[auto_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] md:items-center"
                    style={{
                      backgroundColor: brand.cream,
                      borderColor: `${brand.ink}14`,
                    }}
                  >
                    <div className="flex size-11 items-center justify-center rounded-full bg-[#11333c] text-sm font-bold text-white">
                      {company.rank}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold tracking-tight text-zinc-900">
                        {company.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-zinc-500">
                        {company.category}
                      </p>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center justify-between gap-3 text-xs font-medium text-zinc-500">
                        <span>Visibility score</span>
                        <span className="font-bold tabular-nums text-zinc-900">
                          {company.visibilityScore}
                        </span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-zinc-900/10">
                        <div
                          className="h-full rounded-full bg-brand"
                          style={{
                            width: `${Math.max(0, Math.min(100, company.visibilityScore))}%`,
                          }}
                        />
                      </div>
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold tracking-wide text-zinc-500 uppercase">
                        Top cited peers
                      </p>
                      <p
                        className="mt-1 text-sm font-medium leading-snug"
                        style={{ color: brand.body }}
                      >
                        {company.topCitedPeers.join(", ") || "None listed"}
                      </p>
                    </div>
                  </article>
                ))
              )}
            </div>
          )}
        </div>
      </section>

      <section
        className="w-full overflow-hidden rounded-2xl"
        style={{ backgroundColor: brand.dark }}
        aria-labelledby="index-cta-heading"
      >
        <div className="mx-auto flex max-w-2xl flex-col items-center px-6 py-20 text-center sm:py-24">
          <h2
            id="index-cta-heading"
            className="text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-4xl"
          >
            Want the full 18 prompt teardown for your brand?
          </h2>
          <p className="mt-5 max-w-md text-base font-medium leading-relaxed text-neutral-200/90 sm:text-lg">
            Book a quick call and we will map your ChatGPT, Bing, and Perplexity
            coverage the same way this index will rank the market.
          </p>
          <div className="mt-9">
            <Button
              size="lg"
              className="h-12 cursor-pointer rounded-lg border border-transparent px-6 text-base font-semibold text-[#11333c] hover:bg-white"
              style={{ backgroundColor: brand.lime }}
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
      </section>
    </main>
  );
}
