import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import PatternStrip from "@/components/PatternStrip";
import { TalkToSalesButton } from "@/components/talk-to-sales";
import { Button } from "@/components/ui/button";

import type {
  CaseStudy,
  CaseStudyFigure,
  CaseStudyMetric,
  CaseStudyTable,
} from "./types";

type CaseStudyViewProps = {
  study: CaseStudy;
};

function Figure({ figure }: { figure: CaseStudyFigure }) {
  return (
    <figure className="mt-8 overflow-hidden border border-zinc-200 bg-white">
      <Image
        src={figure.src}
        alt={figure.alt}
        width={figure.width}
        height={figure.height}
        className="h-auto w-full"
        sizes="(max-width: 768px) 100vw, 720px"
      />
      {figure.caption ? (
        <figcaption className="border-t border-zinc-100 px-4 py-3 text-sm leading-relaxed text-zinc-500">
          {figure.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

const MARKDOWN_LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

function LinkedText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(MARKDOWN_LINK)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      nodes.push(text.slice(lastIndex, index));
    }
    const href = match[2];
    const label = match[1];
    const external = /^https?:\/\//i.test(href);
    nodes.push(
      external ? (
        <a
          key={`${href}-${index}`}
          href={href}
          className="underline decoration-[#2462ff]/40 underline-offset-2 hover:decoration-[#2462ff]"
        >
          {label}
        </a>
      ) : (
        <Link
          key={`${href}-${index}`}
          href={href}
          className="underline decoration-[#2462ff]/40 underline-offset-2 hover:decoration-[#2462ff]"
        >
          {label}
        </Link>
      ),
    );
    lastIndex = index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes.length > 0 ? nodes : text;
}

function Prose({ children }: { children: string }) {
  return (
    <p className="text-[15px] leading-[1.75] text-zinc-600 md:text-base">
      <LinkedText text={children} />
    </p>
  );
}

function DataTable({ table }: { table: CaseStudyTable }) {
  const [labelColumn, valueColumn] = table.columns;

  return (
    <div className="mt-8">
      <dl className="divide-y divide-zinc-100 border border-zinc-200 bg-white md:hidden">
        {table.caption ? (
          <p className="border-b border-zinc-100 px-4 py-3 text-sm text-zinc-500">
            {table.caption}
          </p>
        ) : null}
        {table.rows.map((row) => (
          <div key={row.join("|")} className="px-4 py-4">
            <dt className="text-[15px] leading-relaxed text-zinc-700">
              {row[0]}
            </dt>
            <dd className="mt-2 flex items-baseline justify-between gap-3">
              <span className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
                {valueColumn ?? labelColumn}
              </span>
              <span className="text-base font-medium tabular-nums text-zinc-900">
                {row[1]}
              </span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="hidden overflow-x-auto border border-zinc-200 bg-white md:block">
        <table className="w-full text-left text-sm">
          {table.caption ? (
            <caption className="border-b border-zinc-100 px-4 py-3 text-left text-sm text-zinc-500">
              {table.caption}
            </caption>
          ) : null}
          <thead className="bg-zinc-50 text-xs font-medium tracking-wide text-zinc-500 uppercase">
            <tr>
              {table.columns.map((column) => (
                <th key={column} scope="col" className="px-4 py-3 font-medium">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.join("|")} className="border-t border-zinc-100">
                {row.map((cell, index) => (
                  <td
                    key={`${cell}-${index}`}
                    className={`px-4 py-3 align-top leading-relaxed ${
                      index === 0
                        ? "text-zinc-700"
                        : "font-medium tabular-nums text-zinc-900"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function headerGridClass(count: number) {
  if (count === 3) return "md:grid-cols-3";
  if (count === 6) return "md:grid-cols-3";
  return "md:grid-cols-4";
}

function headerCellClass(index: number, count: number) {
  const classes = ["bg-white/70 px-5 py-6 backdrop-blur-sm md:px-8"];

  if (index % 2 === 0) {
    classes.push("border-r");
  }

  const mobileLastRowStart = count - (count % 2 === 0 ? 2 : 1);
  if (index < mobileLastRowStart) {
    classes.push("border-b");
  }

  if (count === 3) {
    classes.push("md:border-b-0");
    classes.push(index < count - 1 ? "md:border-r" : "md:border-r-0");
  } else if (count === 6) {
    classes.push(index < 3 ? "md:border-b" : "md:border-b-0");
    classes.push(index % 3 === 2 ? "md:border-r-0" : "md:border-r");
  } else {
    classes.push("md:border-b-0");
    classes.push(index < count - 1 ? "md:border-r" : "md:border-r-0");
  }

  return classes.join(" ");
}

function MetricStrip({ metrics }: { metrics: CaseStudyMetric[] }) {
  return (
    <div
      className={`relative grid grid-cols-2 border-t ${headerGridClass(metrics.length)}`}
    >
      {metrics.map((metric, index) => (
        <div
          key={metric.label}
          className={headerCellClass(index, metrics.length)}
        >
          <p className="text-2xl font-medium tracking-tight text-zinc-900 tabular-nums md:text-3xl">
            {metric.value}
          </p>
          <p className="mt-1.5 text-xs leading-snug text-zinc-500 md:text-sm">
            {metric.label}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function CaseStudyView({ study }: CaseStudyViewProps) {
  const headerMetrics = study.headerMetrics ?? study.results.metrics;

  return (
    <article className="pb-0">
      <header className="relative overflow-hidden border-b">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(36,98,255,0.08),transparent_55%),linear-gradient(180deg,#fafafa_0%,#f7f7f7_100%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(315deg,rgba(0,0,0,0.03)_0,rgba(0,0,0,0.03)_1px,transparent_0,transparent_50%)] bg-size-[12px_12px] opacity-60"
        />
        <div className="relative px-6 py-16 md:px-12 md:py-24">
          <p className="text-sm font-medium tracking-wide text-[#2462ff]">
            Case study · {study.category}
          </p>
          <p className="mt-6 text-sm font-medium tracking-tight text-zinc-500 uppercase">
            {study.company}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-medium tracking-tight text-balance md:text-5xl lg:text-6xl">
            {study.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-500 text-balance md:text-xl">
            {study.dek}
          </p>
          <p className="mt-6 text-sm text-zinc-500">
            By{" "}
            <Link href="/about" className="underline underline-offset-2 hover:text-zinc-800">
              Rudra Narayan Ghosh
            </Link>
            , Founder
          </p>
          <p className="mt-2 text-sm tabular-nums text-zinc-400">
            Last updated {study.lastUpdated}
          </p>
        </div>

        <MetricStrip metrics={headerMetrics} />
      </header>

      <PatternStrip />

      {study.intro?.length ? (
        <section className="border-b px-6 py-14 md:px-12 md:py-20">
          <div className="mx-auto max-w-2xl">
            <div className="space-y-4">
              {study.intro.map((paragraph) => (
                <Prose key={paragraph.slice(0, 48)}>{paragraph}</Prose>
              ))}
            </div>
            {study.trackingNote ? (
              <p className="mt-8 text-sm leading-relaxed text-zinc-500">
                {study.trackingNote}
              </p>
            ) : null}
          </div>
        </section>
      ) : study.trackingNote ? (
        <section className="border-b px-6 py-8 md:px-12">
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-zinc-500">
            {study.trackingNote}
          </p>
        </section>
      ) : null}

      <section className="border-b px-6 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-2xl">
          <p className="text-sm font-medium text-[#2462ff]">The challenge</p>
          <h2 className="mt-3 text-2xl font-medium tracking-tight text-zinc-900 text-balance md:text-3xl">
            {study.challenge.heading}
          </h2>
          <div className="mt-6 space-y-4">
            {study.challenge.body.map((paragraph) => (
              <Prose key={paragraph.slice(0, 48)}>{paragraph}</Prose>
            ))}
          </div>
          {study.challenge.bullets?.length ? (
            <ul className="mt-8 space-y-3 border-l-2 border-[#2462ff]/30 pl-5">
              {study.challenge.bullets.map((item) => (
                <li
                  key={item}
                  className="text-[15px] leading-relaxed text-zinc-600 md:text-base"
                >
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      <section className="border-b bg-white px-6 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-2xl">
          <p className="text-sm font-medium text-[#2462ff]">The approach</p>
          <h2 className="mt-3 text-2xl font-medium tracking-tight text-zinc-900 text-balance md:text-3xl">
            {study.approach.heading}
          </h2>
          <div className="mt-6 space-y-4">
            {study.approach.intro.map((paragraph) => (
              <Prose key={paragraph.slice(0, 48)}>{paragraph}</Prose>
            ))}
          </div>

          <ol className="mt-12 space-y-0">
            {study.approach.steps.map((step, index) => (
              <li
                key={step.title}
                className="border-t border-zinc-200 py-8 first:border-t-0 first:pt-0 last:pb-0"
              >
                <div className="flex gap-4 md:gap-6">
                  <span
                    aria-hidden
                    className="mt-0.5 shrink-0 text-sm font-medium tabular-nums text-[#2462ff]"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-medium tracking-tight text-zinc-900 md:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.75] text-zinc-600 md:text-base">
                      {step.body}
                    </p>
                    {step.bullets?.length ? (
                      <ul className="mt-4 space-y-2">
                        {step.bullets.map((item) => (
                          <li
                            key={item}
                            className="flex gap-2.5 text-[15px] leading-relaxed text-zinc-600"
                          >
                            <span
                              aria-hidden
                              className="mt-2 size-1 shrink-0 rounded-full bg-[#2462ff]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {step.figure ? <Figure figure={step.figure} /> : null}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <PatternStrip />

      <section className="border-b px-6 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-2xl">
          <p className="text-sm font-medium text-[#2462ff]">The results</p>
          <h2 className="mt-3 text-2xl font-medium tracking-tight text-zinc-900 text-balance md:text-3xl">
            {study.results.heading}
          </h2>
          <div className="mt-6 space-y-4">
            {study.results.intro.map((paragraph) => (
              <Prose key={paragraph.slice(0, 48)}>{paragraph}</Prose>
            ))}
          </div>

          {study.results.table ? <DataTable table={study.results.table} /> : null}

          {study.results.note ? (
            <p className="mt-6 text-[15px] leading-relaxed text-zinc-600 md:text-base">
              {study.results.note}
            </p>
          ) : null}

          {study.results.hideMetricList ? null : (
            <div className="mt-12 space-y-14">
              {study.results.metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <p className="text-4xl font-medium tracking-tight text-[#2462ff] tabular-nums md:text-5xl">
                      {metric.value}
                    </p>
                    <p className="text-lg font-medium tracking-tight text-zinc-900">
                      {metric.label}
                    </p>
                  </div>
                  {metric.detail ? (
                    <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-zinc-600 md:text-base">
                      {metric.detail}
                    </p>
                  ) : null}
                  {metric.figure ? <Figure figure={metric.figure} /> : null}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {study.sections?.map((section) => (
        <section
          key={section.heading}
          className="border-b px-6 py-14 md:px-12 md:py-20"
        >
          <div className="mx-auto max-w-2xl">
            <p className="text-sm font-medium text-[#2462ff]">{section.eyebrow}</p>
            <h2 className="mt-3 text-2xl font-medium tracking-tight text-zinc-900 text-balance md:text-3xl">
              {section.heading}
            </h2>
            <div className="mt-6 space-y-4">
              {section.body.map((paragraph) => (
                <Prose key={paragraph.slice(0, 48)}>{paragraph}</Prose>
              ))}
            </div>
            {section.table ? <DataTable table={section.table} /> : null}
            {section.note ? (
              <p className="mt-6 text-[15px] leading-relaxed text-zinc-600 md:text-base">
                {section.note}
              </p>
            ) : null}
          </div>
        </section>
      ))}

      <section className="border-b px-6 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-2xl">
          <p className="text-sm font-medium text-[#2462ff]">Why it matters</p>
          <h2 className="mt-3 text-2xl font-medium tracking-tight text-zinc-900 text-balance md:text-3xl">
            {study.closing.heading}
          </h2>
          <div className="mt-6 space-y-4">
            {study.closing.body.map((paragraph) => (
              <Prose key={paragraph.slice(0, 48)}>{paragraph}</Prose>
            ))}
          </div>
        </div>
      </section>

      {study.methodology ? (
        <section className="border-b bg-white px-6 py-14 md:px-12 md:py-20">
          <div className="mx-auto max-w-2xl">
            <p className="text-sm font-medium text-[#2462ff]">Methodology</p>
            <h2 className="mt-3 text-2xl font-medium tracking-tight text-zinc-900 text-balance md:text-3xl">
              {study.methodology.heading}
            </h2>
            <div className="mt-6 space-y-4">
              {study.methodology.body.map((paragraph) => (
                <Prose key={paragraph.slice(0, 48)}>{paragraph}</Prose>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <aside className="bg-zinc-950 px-6 py-14 text-white md:px-12 md:py-20">
        <div className="mx-auto max-w-2xl">
          <p className="text-sm font-medium text-[#7a9fff]">
            {study.cta?.eyebrow ?? "Next step"}
          </p>
          <p className="mt-3 text-3xl font-medium tracking-tight text-balance md:text-4xl">
            {study.cta?.heading ??
              "See where AI answers mention you, and where they don't."}
          </p>
          {study.cta ? (
            <div className="mt-4 max-w-xl space-y-4">
              {study.cta.body.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 48)}
                  className="text-[15px] leading-relaxed text-zinc-400 md:text-base"
                >
                  <LinkedText text={paragraph} />
                </p>
              ))}
            </div>
          ) : (
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-zinc-400 md:text-base">
              Dodox tracks visibility, answer position, sentiment, and cited
              sources across ChatGPT, Gemini, AI Mode, and more, so the next
              recommendation is something you can measure and work on.
            </p>
          )}
          <div className="mt-8">
            {study.cta ? (
              <Button
                size="lg"
                className="bg-[#2462ff] px-5 text-white hover:bg-[#2462ff]/90"
                render={<Link href={study.cta.href} />}
              >
                {study.cta.label}
              </Button>
            ) : (
              <TalkToSalesButton
                source={`case-study-${study.slug}`}
                size="lg"
                className="bg-[#2462ff] px-5 text-white hover:bg-[#2462ff]/90"
              >
                Talk to sales
              </TalkToSalesButton>
            )}
          </div>
        </div>
      </aside>
      <PatternStrip />
    </article>
  );
}
