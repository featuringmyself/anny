import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { brand } from "@/components/Home/brand";

import { CompareHeading } from "./CompareSections";
import { COMPARE_CHECKED_ON, type CompareSource } from "./types";

const otherPages = [
  {
    href: "/compare/ahrefs",
    label: "Dodox vs Ahrefs",
    framing: "Brand Radar already tracks AI mentions.",
  },
  {
    href: "/compare/semrush",
    label: "Dodox vs Semrush",
    framing: "The $99 toolkit versus a separate GEO workflow.",
  },
  {
    href: "/compare/profound",
    label: "Dodox vs Profound",
    framing: "Enterprise contract versus a published monthly price.",
  },
] as const;

export default function CompareSources({
  slug,
  sources,
}: {
  slug: string;
  sources: readonly CompareSource[];
}) {
  return (
    <section
      className="w-full rounded-2xl bg-white"
      aria-labelledby="compare-sources-heading"
    >
      <CompareHeading
        id="compare-sources-heading"
        title="Sources"
        intro={`Prices and features change. The figures on this page were checked on ${COMPARE_CHECKED_ON}. Confirm them on the vendor pages before you buy.`}
      />
      <div className="mx-auto max-w-3xl px-6 pt-8 pb-16 sm:pb-20">
        <ul className="grid gap-3">
          {sources.map((source) => (
            <li key={source.href}>
              <a
                href={source.href}
                className="flex items-start justify-between gap-3 rounded-2xl border px-5 py-4"
                style={{
                  borderColor: `${brand.ink}22`,
                  backgroundColor: brand.cream,
                }}
                rel="noreferrer"
                target="_blank"
              >
                <span
                  className="text-base font-semibold"
                  style={{ color: brand.tertiary }}
                >
                  {source.label}
                </span>
                <ArrowUpRight
                  className="mt-0.5 size-4 shrink-0 text-zinc-400"
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </ul>

        <h3
          className="mt-12 text-center text-sm font-bold tracking-[0.08em] uppercase"
          style={{ color: brand.tertiary }}
        >
          Other comparisons
        </h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {otherPages
            .filter((page) => page.href !== slug)
            .map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  className="block rounded-2xl border px-5 py-4"
                  style={{
                    borderColor: `${brand.ink}22`,
                    backgroundColor: brand.peach,
                  }}
                >
                  <span className="text-base font-bold tracking-tight text-zinc-900">
                    {page.label}
                  </span>
                  <span
                    className="mt-1 block text-sm font-medium"
                    style={{ color: brand.body }}
                  >
                    {page.framing}
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
