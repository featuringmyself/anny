import Image from "next/image";
import Link from "next/link";

import { TalkToSalesButton } from "@/components/talk-to-sales";
import { Button } from "@/components/ui/button";
import { productShots } from "@/lib/product-shots";
import heroDashboard from "@/public/features/chatgpt/hero-dashboard.webp";

export default function AiModeHero() {
  return (
    <section
      className="border-b border-border px-6 py-14 md:px-12 md:py-20"
      aria-labelledby="ai-mode-hero-heading"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] lg:gap-14">
        <div>
          <p className="mb-4 flex items-center gap-2 text-sm font-medium text-[#2462ff]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/trackModel/ai_mode-logo.svg"
              alt="Google AI Mode logo"
              width={16}
              height={16}
              className="size-4 object-contain"
              draggable={false}
            />
            Google AI Mode
          </p>
          <h1
            id="ai-mode-hero-heading"
            className="max-w-xl text-4xl font-medium tracking-tight text-balance md:text-5xl"
          >
            Google AI Mode tracker: see AI Mode and AI Overviews side by side
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-pretty text-zinc-500">
            Run the same buyer query on both Google surfaces. Dodox shows whether
            you&apos;re named, where you sit in the answer, which pages get
            cited, and where one surface names you and the other doesn&apos;t.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <TalkToSalesButton
              size="lg"
              className="bg-[#2462ff] px-4 hover:bg-[#2462ff]/90"
              source="ai-mode-hero"
            />
            <Button
              size="lg"
              variant="outline"
              className="px-5"
              render={<Link href="/pricing" />}
            >
              See pricing
            </Button>
          </div>
        </div>

        <figure className="relative min-w-0 overflow-hidden border border-border bg-white">
          <Image
            src={heroDashboard}
            alt={productShots.chatgptHero.alt}
            width={heroDashboard.width}
            height={heroDashboard.height}
            className="h-auto w-full"
            sizes="(max-width: 1024px) 100vw, 55vw"
            placeholder="blur"
            priority
          />
          <figcaption className="border-t border-border px-4 py-3 text-sm leading-relaxed text-zinc-500">
            {productShots.chatgptHero.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
