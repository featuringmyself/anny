import type { ReactNode } from "react";

import { brand } from "@/components/Home/brand";
import { RegisterCtaLink } from "@/components/register-cta-link";
import { TalkToSalesButton } from "@/components/talk-to-sales";
import { Button } from "@/components/ui/button";

import { COMPARE_CHECKED_ON } from "./types";

type CompareHeroProps = {
  competitor: string;
  headline: ReactNode;
  shortAnswer: string;
};

export default function CompareHero({
  competitor,
  headline,
  shortAnswer,
}: CompareHeroProps) {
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

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 pt-16 pb-16 text-center sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
        <p
          className="text-sm font-semibold tracking-[0.08em] uppercase"
          style={{ color: brand.tertiary }}
        >
          Dodox vs {competitor}
        </p>

        <h1
          id="compare-hero-heading"
          className="mt-3 max-w-3xl text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl lg:text-[3.25rem]"
          style={{ color: brand.tertiary }}
        >
          {headline}
        </h1>

        <p
          className="mt-5 max-w-2xl text-base leading-relaxed font-medium sm:mt-6 sm:text-lg"
          style={{ color: brand.body }}
        >
          {shortAnswer}
        </p>

        <p
          className="mt-4 max-w-xl text-sm font-medium"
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
      </div>
    </header>
  );
}
