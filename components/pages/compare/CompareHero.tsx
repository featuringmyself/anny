import type { ReactNode } from "react";
import Image from "next/image";

import { brand } from "@/components/Home/brand";
import { RegisterCtaLink } from "@/components/register-cta-link";
import { TalkToSalesButton } from "@/components/talk-to-sales";
import { Button } from "@/components/ui/button";
import dashboard from "@/public/features/chatgpt/hero-dashboard.webp";

import CompareJumpNav from "./CompareJumpNav";
import { COMPARE_CHECKED_ON, type ComparePrice } from "./types";

type CompareHeroProps = {
  competitor: string;
  productName: string;
  headline: ReactNode;
  shortAnswer: string;
  prices: {
    dodox: ComparePrice;
    competitor: ComparePrice;
  };
};

function splitHeadline(headline: string) {
  const breakAt = headline.indexOf(". ");
  if (breakAt === -1) return { lead: headline, rest: null };
  return {
    lead: headline.slice(0, breakAt + 1),
    rest: headline.slice(breakAt + 2),
  };
}

export default function CompareHero({
  competitor,
  productName,
  headline,
  shortAnswer,
  prices,
}: CompareHeroProps) {
  const parts = typeof headline === "string" ? splitHeadline(headline) : null;

  return (
    <header
      className="relative w-full overflow-hidden rounded-2xl bg-[#f6f7f4]"
      aria-labelledby="compare-hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        aria-hidden
      >
        <div className="absolute top-[-18%] right-[-10%] h-100 w-120 rounded-full bg-[#c5f247]/16 blur-[140px]" />
        <div className="absolute bottom-[-24%] left-[-12%] h-90 w-110 rounded-full bg-[#45ab8d]/12 blur-[140px]" />
      </div>

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 pt-14 text-center sm:pt-16 lg:pt-20">
        <p
          className="inline-flex items-center rounded-full border px-4 py-1.5 text-[11px] font-semibold tracking-[0.08em] uppercase sm:text-xs"
          style={{ color: brand.heading, borderColor: `${brand.heading}80` }}
        >
          Dodox vs {competitor}
        </p>

        <h1
          id="compare-hero-heading"
          className="mt-6 max-w-3xl text-[2rem] leading-[1.12] font-bold tracking-tight text-balance sm:text-4xl lg:text-[3.1rem] lg:leading-[1.08]"
          style={{ color: brand.heading }}
        >
          {parts ? (
            <>
              <span className="block">{parts.lead}</span>
              {parts.rest ? (
                <span className="mt-2 block text-[0.78em] font-bold text-zinc-500 sm:text-[0.72em]">
                  {parts.rest}
                </span>
              ) : null}
            </>
          ) : (
            headline
          )}
        </h1>

        <p
          className="mt-5 max-w-2xl text-base leading-relaxed font-medium text-balance sm:mt-6 sm:text-lg"
          style={{ color: brand.body }}
        >
          {shortAnswer}
        </p>

        <p
          className="mt-4 max-w-2xl text-sm font-medium text-balance"
          style={{ color: brand.bodyStrong }}
        >
          Published by Dodox. Facts checked {COMPARE_CHECKED_ON} against each
          vendor&apos;s public pages.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            size="lg"
            className="h-12 rounded-lg border border-zinc-900 bg-brand px-6 text-base font-semibold text-white shadow-sm hover:bg-emerald-50 hover:text-black"
            render={<RegisterCtaLink source="compare-hero" />}
          >
            Start tracking
          </Button>
          <TalkToSalesButton
            size="lg"
            className="h-12 cursor-pointer rounded-lg border border-zinc-900 bg-white px-6 text-base font-semibold text-zinc-900 shadow-sm hover:bg-zinc-900 hover:text-white"
            source="compare-hero"
          />
        </div>

        <div className="mt-8 grid w-full max-w-3xl gap-3 text-left sm:grid-cols-2">
          <PriceTile name="Dodox" price={prices.dodox} featured />
          <PriceTile name={productName} price={prices.competitor} />
        </div>

        <CompareJumpNav />
      </div>

      <figure className="relative mx-auto mt-10 max-w-5xl px-4 sm:px-8">
        <div className="overflow-hidden rounded-t-2xl border border-b-0 border-zinc-900/10 bg-white shadow-[0_-8px_40px_rgba(17,51,60,0.06)]">
          <Image
            src={dashboard}
            alt="Dodox dashboard showing AI visibility, competitor trends, and sentiment"
            className="h-auto w-full"
            sizes="(min-width: 1024px) 64rem, 100vw"
            priority
          />
        </div>
        <figcaption className="sr-only">
          Dodox product screen used on the comparison pages
        </figcaption>
      </figure>
    </header>
  );
}

function PriceTile({
  name,
  price,
  featured = false,
}: {
  name: string;
  price: ComparePrice;
  featured?: boolean;
}) {
  return (
    <div
      className="rounded-2xl border px-5 py-4"
      style={{
        backgroundColor: featured ? brand.cream : "#fff",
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
      <p className="mt-2 text-2xl font-bold tracking-tight text-zinc-900">
        {price.amount}
      </p>
      <p
        className="mt-1 text-sm leading-relaxed font-medium"
        style={{ color: brand.body }}
      >
        {price.note}
      </p>
    </div>
  );
}
