import Link from "next/link";

import { TalkToSalesButton } from "@/components/talk-to-sales";
import { Button } from "@/components/ui/button";

import { SectionEyebrow, SectionIntro } from "./shared";

const steps = [
  {
    step: "01",
    title: "Confirm which surface dropped you",
    body: "Open the same query on AI Mode and AI Overviews. A gap on one surface is a different problem from a gap on both.",
  },
  {
    step: "02",
    title: "Read the cited pages",
    body: "See which URLs the answer used, which of those pages mention you, and which ones recommend a competitor instead.",
  },
  {
    step: "03",
    title: "Ship the ranked recommendation",
    body: "Dodox ranks the next page, citation, or source to pursue. The SEO & GEO Agent can take that work from the monitoring gap to a published change.",
  },
] as const;

export default function AiModeGapActions() {
  return (
    <section
      className="border-b border-border bg-zinc-50/80 px-6 py-14 md:px-12 md:py-20"
      aria-labelledby="ai-mode-gap-heading"
    >
      <SectionIntro
        eyebrow={<SectionEyebrow>When you are missing</SectionEyebrow>}
        title="What to do when AI Mode leaves you out"
        titleId="ai-mode-gap-heading"
        description="A missing mention is a starting point. Use the cited sources, the competitor set, and the ranked recommendation to decide what to change next."
      />

      <ol className="mt-10 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
        {steps.map((item) => (
          <li key={item.step} className="bg-white p-6 md:p-7">
            <p className="text-sm font-medium tabular-nums text-[#2462ff]">
              {item.step}
            </p>
            <h3 className="mt-3 text-lg font-medium tracking-tight">
              {item.title}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-pretty text-zinc-500">
              {item.body}
            </p>
          </li>
        ))}
      </ol>

      <p className="mt-8 max-w-2xl text-[15px] leading-relaxed text-zinc-500">
        AI Mode tracking sits under AI Monitoring on{" "}
        <Link
          href="/pricing"
          className="font-medium text-[#2462ff] underline-offset-4 hover:underline"
        >
          pricing
        </Link>
        . The SEO & GEO Agent includes Monitoring and ships the recommended
        work.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <TalkToSalesButton
          size="lg"
          className="bg-[#2462ff] px-5 hover:bg-[#2462ff]/90"
          source="ai-mode-gap-actions"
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
    </section>
  );
}
