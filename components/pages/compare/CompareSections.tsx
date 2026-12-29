import Link from "next/link";

import { brand } from "@/components/Home/brand";

import type { CompareParagraph, CompareSection } from "./types";

function paragraphKey(paragraph: CompareParagraph) {
  return typeof paragraph === "string"
    ? paragraph
    : `${paragraph.before}${paragraph.label}${paragraph.after}`;
}

function CompareParagraphText({ paragraph }: { paragraph: CompareParagraph }) {
  if (typeof paragraph === "string") {
    return paragraph;
  }

  return (
    <>
      {paragraph.before}
      <Link
        href={paragraph.href}
        className="font-semibold underline underline-offset-4"
        style={{ color: brand.tertiary }}
      >
        {paragraph.label}
      </Link>
      {paragraph.after}
    </>
  );
}

export function CompareMethod({ method }: { method: string }) {
  return (
    <section
      className="w-full rounded-2xl bg-white"
      aria-labelledby="compare-method-heading"
    >
      <div className="mx-auto max-w-3xl px-6 py-14 sm:py-16">
        <h2
          id="compare-method-heading"
          className="text-[1.75rem] leading-tight font-bold tracking-tight sm:text-3xl"
          style={{ color: brand.tertiary }}
        >
          How this comparison was checked
        </h2>
        <p
          className="mt-4 text-base leading-relaxed font-medium sm:text-lg"
          style={{ color: brand.body }}
        >
          {method}
        </p>
      </div>
    </section>
  );
}

export function CompareProducts({
  competitor,
  products,
}: {
  competitor: string;
  products: readonly { name: string; body: string }[];
}) {
  return (
    <section
      className="w-full rounded-2xl bg-white"
      aria-labelledby="compare-products-heading"
    >
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <h2
          id="compare-products-heading"
          className="text-center text-[1.75rem] leading-tight font-bold tracking-tight sm:text-3xl"
          style={{ color: brand.tertiary }}
        >
          What each product is
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {products.map((product, index) => (
            <article
              key={product.name}
              className="rounded-2xl border p-7 sm:p-8"
              style={{
                backgroundColor: index === 0 ? brand.cream : brand.peach,
                borderColor: brand.ink,
              }}
            >
              <h3
                className="text-xl font-bold tracking-tight"
                style={{ color: brand.tertiary }}
              >
                {product.name}
              </h3>
              <p
                className="mt-4 text-base leading-relaxed font-medium"
                style={{ color: brand.bodyStrong }}
              >
                {product.body}
              </p>
            </article>
          ))}
        </div>
        <p className="sr-only">Comparison of Dodox and {competitor}</p>
      </div>
    </section>
  );
}

export function CompareNarrative({
  sections,
}: {
  sections: readonly CompareSection[];
}) {
  return (
    <>
      {sections.map((section) => (
        <section
          key={section.id}
          className="w-full rounded-2xl bg-white"
          aria-labelledby={section.id}
        >
          <div className="mx-auto max-w-3xl px-6 py-14 sm:py-16">
            <h2
              id={section.id}
              className="text-[1.75rem] leading-tight font-bold tracking-tight sm:text-3xl"
              style={{ color: brand.tertiary }}
            >
              {section.heading}
            </h2>
            <p
              className="mt-4 text-base leading-relaxed font-semibold sm:text-lg"
              style={{ color: brand.bodyStrong }}
            >
              {section.answer}
            </p>
            {section.paragraphs.map((paragraph) => (
              <p
                key={paragraphKey(paragraph)}
                className="mt-4 text-base leading-relaxed font-medium"
                style={{ color: brand.body }}
              >
                <CompareParagraphText paragraph={paragraph} />
              </p>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

export function CompareCompetitorBetter({
  competitor,
  points,
}: {
  competitor: string;
  points: readonly string[];
}) {
  return (
    <section
      className="w-full rounded-2xl"
      style={{ backgroundColor: brand.dark }}
      aria-labelledby="compare-competitor-better-heading"
    >
      <div className="mx-auto max-w-3xl px-6 py-14 sm:py-16">
        <h2
          id="compare-competitor-better-heading"
          className="text-[1.75rem] leading-tight font-bold tracking-tight text-white sm:text-3xl"
        >
          Where {competitor} is the better buy
        </h2>
        <ul className="mt-8 space-y-4">
          {points.map((point) => (
            <li
              key={point}
              className="border-b border-white/10 pb-4 text-base leading-relaxed font-medium text-neutral-200/90 last:border-b-0 last:pb-0"
            >
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
