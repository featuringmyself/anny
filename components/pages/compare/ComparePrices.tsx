import { brand } from "@/components/Home/brand";

import { CompareHeading } from "./CompareSections";
import type { ComparePrice, CompareRow } from "./types";
import VsMatrix from "./VsMatrix";

export default function ComparePrices({
  competitor,
  note,
  prices,
  rows,
}: {
  competitor: string;
  note: string;
  prices: { dodox: ComparePrice; competitor: ComparePrice };
  rows: readonly CompareRow[];
}) {
  return (
    <div id="compare-prices" className="flex scroll-mt-24 flex-col gap-3 sm:gap-4">
      <section
        className="w-full scroll-mt-24 rounded-2xl bg-white"
        aria-labelledby="compare-pricing-heading"
      >
        <CompareHeading
          id="compare-pricing-heading"
          title="Published prices"
          intro={note}
        />
        <div className="mx-auto grid max-w-5xl gap-4 px-6 pt-10 pb-16 sm:pb-20 md:grid-cols-2">
          <PriceCard name="Dodox" price={prices.dodox} featured />
          <PriceCard name={competitor} price={prices.competitor} />
        </div>
      </section>
      <VsMatrix
        competitor={competitor}
        heading="What the price includes"
        intro="The same published figures, broken out by the purchase a team is actually making."
        rows={rows}
        headingId="compare-price-detail-heading"
      />
    </div>
  );
}

function PriceCard({
  name,
  price,
  featured = false,
}: {
  name: string;
  price: ComparePrice;
  featured?: boolean;
}) {
  return (
    <article
      className="rounded-2xl border p-7 sm:p-8"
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
        {name}
      </p>
      <p className="mt-3 text-4xl font-bold tracking-tight text-zinc-900">
        {price.amount}
      </p>
      <p
        className="mt-3 text-base leading-relaxed font-medium"
        style={{ color: brand.bodyStrong }}
      >
        {price.note}
      </p>
    </article>
  );
}
