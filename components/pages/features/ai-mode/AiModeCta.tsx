import Link from "next/link";

import { TalkToSalesButton } from "@/components/talk-to-sales";
import { Button } from "@/components/ui/button";

export default function AiModeCta() {
  return (
    <section className="border-b bg-zinc-950 px-6 py-14 text-white md:px-12 md:py-20">
      <h2 className="max-w-2xl text-3xl font-medium tracking-tight text-balance md:text-4xl">
        Track AI Mode and AI Overviews on the queries buyers actually ask
      </h2>
      <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-400 text-balance">
        See whether you are named on each Google surface, which pages get cited,
        and where one answer recommends you and the other does not.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <TalkToSalesButton
          size="lg"
          className="bg-[#2462ff] px-5 text-white hover:bg-[#2462ff]/90"
          source="ai-mode-footer-cta"
        />
        <Button
          size="lg"
          variant="outline"
          className="border-zinc-700 bg-transparent px-5 text-white hover:bg-zinc-900 hover:text-white"
          render={<Link href="/pricing" />}
        >
          See pricing
        </Button>
      </div>
    </section>
  );
}
