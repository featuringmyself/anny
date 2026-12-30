import Image from "next/image";
import Link from "next/link";

import logoImg from "@/public/logo.png";
import { cn } from "@/lib/utils";

import PromptsDrawer from "./PromptsDrawer";
import ProspectVideo from "./ProspectVideo";
import ScreenshotLightbox from "./ScreenshotLightbox";
import type { ProspectReport } from "./types";

type MemoHeroProps = {
  report: ProspectReport;
};

function toneClass(
  tone: "critical" | "warning" | "neutral" | "info" | undefined,
): string {
  switch (tone) {
    case "critical":
      return "text-[#b42318]";
    case "warning":
      return "text-amber-800";
    case "info":
      return "text-[#225864]";
    default:
      return "text-[#11333c]";
  }
}

export default function MemoHero({ report }: MemoHeroProps) {
  const { hero, outreach } = report;

  return (
    <section aria-labelledby="memo-headline">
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
        <p className="max-w-[18rem] text-right text-[11px] leading-snug text-[#5c6b73] sm:max-w-none sm:text-xs">
          {hero.topLine}
        </p>
      </div>

      <div className="px-6 pt-10 pb-8 md:px-12 md:pt-16 md:pb-10">
        <h1
          id="memo-headline"
          className="max-w-3xl text-4xl font-medium tracking-tight text-[#11333c] text-balance md:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
        >
          {hero.headline}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5c6b73] text-balance md:text-lg">
          {hero.subheadline}
        </p>
      </div>

      <ProspectVideo report={report} />

      <div
        className={cn(
          "grid grid-cols-2 border-y border-[#225864]/12",
          hero.metrics.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4",
        )}
      >
        {hero.metrics.map((metric, index) => (
          <div
            key={metric.label}
            className={cn(
              "px-5 py-5 md:px-8 md:py-6",
              index % 2 === 0 && "border-r border-[#225864]/12",
              index < 2 && "border-b border-[#225864]/12 md:border-b-0",
              index < hero.metrics.length - 1 &&
                "md:border-r md:border-[#225864]/12",
            )}
          >
            <p
              className={cn(
                "text-2xl font-medium tracking-tight tabular-nums md:text-3xl",
                toneClass(metric.tone),
              )}
            >
              {metric.value}
            </p>
            <p className="mt-1.5 text-xs leading-snug text-[#5c6b73]">
              {metric.label}
            </p>
          </div>
        ))}
      </div>

      <div className="px-6 py-10 md:px-12 md:py-12">
        <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
          <div className="min-w-0">
            <p className="font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
              Exact prompt from our email
            </p>
            <blockquote className="mt-4 border-l-2 border-[#225864]/25 pl-5">
              <p className="text-xl font-medium tracking-tight text-[#11333c] text-balance md:text-2xl">
                “{outreach.prompt}”
              </p>
              <p className="mt-3 text-sm font-medium text-[#b42318]">
                {outreach.status}
              </p>
            </blockquote>

            <div className="mt-6 rounded-xl border border-amber-700/20 bg-amber-50/50 p-5">
              <p className="text-sm font-medium text-[#11333c]">
                {outreach.blindSpotTitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#5c6b73]">
                {outreach.blindSpotBody}
              </p>
              <p className="mt-3 text-xs text-amber-900/70">{outreach.bingNote}</p>
            </div>

            <ul className="mt-5 flex min-w-0 flex-wrap gap-1.5">
              {outreach.firmsShown.map((firm) => (
                <li
                  key={firm}
                  className="rounded-md border border-[#225864]/10 bg-[#F7F7F7] px-2 py-1 text-[11px] text-[#2a3f44]"
                >
                  {firm}
                </li>
              ))}
            </ul>
          </div>

          <ScreenshotLightbox
            shot={outreach.screenshot}
            priority
            imageClassName="max-h-[440px] object-top"
          />
        </div>
      </div>

      <PromptsDrawer
        slug={report.slug}
        brand={report.brand}
        prompts={report.prompts}
        heading={report.promptsHeading}
      />
    </section>
  );
}
