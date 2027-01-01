import Link from "next/link";

import { brand } from "@/components/Home/brand";

import type { CompareParagraph, ComparePrice, CompareSection } from "./types";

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

export function CompareHeading({
  id,
  title,
  intro,
}: {
  id: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 pt-16 text-center sm:pt-20">
      <h2
        id={id}
        className="text-[1.75rem] leading-tight font-bold tracking-tight sm:text-3xl"
        style={{ color: brand.tertiary }}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className="mx-auto mt-4 max-w-2xl text-base leading-relaxed font-medium sm:text-lg"
          style={{ color: brand.body }}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}

export function CompareMethod({ method }: { method: string }) {
  return (
    <section
      className="w-full rounded-2xl"
      style={{ backgroundColor: brand.cream }}
      aria-labelledby="compare-method-heading"
    >
      <div className="mx-auto max-w-3xl px-6 py-8 sm:py-10">
        <h2
          id="compare-method-heading"
          className="text-sm font-bold tracking-[0.08em] uppercase"
          style={{ color: brand.tertiary }}
        >
          How this comparison was checked
        </h2>
        <p
          className="mt-3 text-sm leading-relaxed font-medium sm:text-base"
          style={{ color: brand.bodyStrong }}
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
  prices,
}: {
  competitor: string;
  products: readonly { name: string; body: string }[];
  prices: { dodox: ComparePrice; competitor: ComparePrice };
}) {
  return (
    <section
      id="compare-products"
      className="w-full scroll-mt-24 rounded-2xl bg-white"
      aria-labelledby="compare-products-heading"
    >
      <CompareHeading
        id="compare-products-heading"
        title="What each product is"
        intro="The competitor is described from its own public pages. Dodox is described from the pricing page."
      />
      <div className="mx-auto grid max-w-5xl gap-4 px-6 pt-10 pb-16 sm:gap-5 sm:pb-20 md:grid-cols-2">
        {products.map((product, index) => {
          const featured = index === 0;
          const price = featured ? prices.dodox : prices.competitor;
          return (
            <article
              key={product.name}
              className="flex flex-col rounded-2xl border p-7 sm:p-8"
              style={{
                backgroundColor: featured ? brand.cream : brand.peach,
                borderColor: brand.ink,
                outline: featured ? `2px solid ${brand.lime}` : undefined,
              }}
            >
              <p
                className="text-[11px] font-bold tracking-[0.08em] uppercase"
                style={{ color: brand.tertiary }}
              >
                {featured ? "Dodox" : "Competitor"}
              </p>
              <h3
                className="mt-2 text-xl font-bold tracking-tight sm:text-2xl"
                style={{ color: brand.tertiary }}
              >
                {product.name}
              </h3>
              <p className="mt-4 text-3xl font-bold tracking-tight text-zinc-900">
                {price.amount}
              </p>
              <p
                className="mt-1 text-sm leading-relaxed font-medium"
                style={{ color: brand.body }}
              >
                {price.note}
              </p>
              <p
                className="mt-5 text-base leading-relaxed font-medium"
                style={{ color: brand.bodyStrong }}
              >
                {product.body}
              </p>
            </article>
          );
        })}
      </div>
      <p className="sr-only">Comparison of Dodox and {competitor}</p>
    </section>
  );
}

export function CompareNarrative({
  sections,
}: {
  sections: readonly CompareSection[];
}) {
  return (
    <section
      className="w-full rounded-2xl bg-white"
      aria-labelledby="compare-reading-heading"
    >
      <CompareHeading
        id="compare-reading-heading"
        title="The questions buyers actually ask"
        intro="Each answer is taken from the vendor pages checked for this comparison."
      />
      <div className="mx-auto grid max-w-5xl gap-4 px-6 pt-10 pb-16 sm:pb-20">
        {sections.map((section, index) => (
          <article
            key={section.id}
            className="rounded-2xl border p-6 sm:p-8"
            style={{
              borderColor: `${brand.ink}22`,
              backgroundColor: index % 2 === 0 ? "#fff" : brand.sticker,
            }}
          >
            <p
              className="text-[11px] font-bold tracking-[0.08em] uppercase"
              style={{ color: brand.tertiary }}
            >
              {String(index + 1).padStart(2, "0")}
            </p>
            <h2
              id={section.id}
              className="mt-2 text-2xl leading-tight font-bold tracking-tight"
              style={{ color: brand.tertiary }}
            >
              {section.heading}
            </h2>
            <p
              className="mt-4 rounded-xl px-4 py-3 text-base leading-relaxed font-semibold sm:text-lg"
              style={{
                backgroundColor: brand.cream,
                color: brand.bodyStrong,
              }}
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
          </article>
        ))}
      </div>
    </section>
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
      className="w-full rounded-2xl bg-white"
      aria-labelledby="compare-competitor-better-heading"
    >
      <CompareHeading
        id="compare-competitor-better-heading"
        title={`Where ${competitor} is the better buy`}
      />
      <ul className="mx-auto mt-10 grid max-w-5xl gap-3 px-6 pb-16 sm:pb-20 md:grid-cols-2">
        {points.map((point) => (
          <li
            key={point}
            className="rounded-2xl border px-5 py-4 text-base leading-relaxed font-medium"
            style={{
              backgroundColor: brand.peach,
              borderColor: `${brand.ink}22`,
              color: brand.bodyStrong,
            }}
          >
            {point}
          </li>
        ))}
      </ul>
    </section>
  );
}
