import Link from "next/link";

import { brand } from "@/components/Home/brand";

import { COMPARE_CHECKED_ON, type CompareSource } from "./types";

const otherPages = [
  { href: "/compare/ahrefs", label: "Dodox vs Ahrefs" },
  { href: "/compare/semrush", label: "Dodox vs Semrush" },
  { href: "/compare/profound", label: "Dodox vs Profound" },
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
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <h2
          id="compare-sources-heading"
          className="text-[1.75rem] leading-tight font-bold tracking-tight sm:text-3xl"
          style={{ color: brand.tertiary }}
        >
          Sources
        </h2>
        <p
          className="mt-4 text-base leading-relaxed font-medium"
          style={{ color: brand.body }}
        >
          Prices and features change. The figures on this page were checked on{" "}
          {COMPARE_CHECKED_ON}. Confirm them on the vendor pages before you buy.
        </p>
        <ul className="mt-6 space-y-3">
          {sources.map((source) => (
            <li key={source.href}>
              <a
                href={source.href}
                className="text-base font-semibold underline underline-offset-4"
                style={{ color: brand.tertiary }}
                rel="noreferrer"
                target="_blank"
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>

        <h3
          className="mt-12 text-sm font-bold tracking-[0.08em] uppercase"
          style={{ color: brand.tertiary }}
        >
          Other comparisons
        </h3>
        <ul className="mt-4 flex flex-col gap-2">
          {otherPages
            .filter((page) => page.href !== slug)
            .map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  className="text-base font-semibold underline underline-offset-4"
                  style={{ color: brand.bodyStrong }}
                >
                  {page.label}
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
