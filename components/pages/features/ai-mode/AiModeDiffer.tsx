import Link from "next/link";

import { SectionEyebrow } from "./shared";

const rows = [
  {
    label: "Answer shape",
    aiMode:
      "A longer synthesized answer, often with follow-up questions that keep the conversation going.",
    overview:
      "A compressed block above classic results. The shortlist is short, and the rest of the page stays a traditional SERP.",
  },
  {
    label: "How brands show up",
    aiMode:
      "A brand can be named in the body, in a follow-up, or in the cited sources that support the answer.",
    overview:
      "Visibility is closer to binary: the Overview names you, or it does not.",
  },
  {
    label: "Same query, different brands",
    aiMode:
      "AI Mode can recommend a set of brands that never appear in the Overview for that query.",
    overview:
      "The Overview can name a different shortlist, cite different pages, or skip a brand AI Mode just recommended.",
  },
] as const;

export default function AiModeDiffer() {
  return (
    <section
      className="border-b border-border"
      aria-labelledby="ai-mode-differ-heading"
    >
      <div className="border-b border-border px-6 py-10 md:px-12">
        <SectionEyebrow className="mb-0">The two surfaces</SectionEyebrow>
        <h2
          id="ai-mode-differ-heading"
          className="mt-2 max-w-2xl text-3xl font-medium tracking-tight text-balance md:text-4xl"
        >
          How AI Mode and AI Overviews differ
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-pretty text-zinc-500">
          Google runs two generative surfaces on Search. AI Mode writes a longer
          answer and invites follow-ups. AI Overviews compress the answer into a
          block that often names different brands for the same query. Tracking
          one surface leaves the other unmeasured.
        </p>
      </div>

      <div>
        {rows.map((row) => (
          <article
            key={row.label}
            className="border-b border-border px-6 py-6 md:px-12"
          >
            <h3 className="text-sm font-medium text-zinc-900">{row.label}</h3>
            <div className="mt-4 grid gap-5 md:grid-cols-2 md:gap-10">
              <div>
                <p className="text-xs font-medium tracking-wide text-zinc-400 uppercase">
                  AI Mode
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                  {row.aiMode}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-wide text-zinc-400 uppercase">
                  AI Overviews
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                  {row.overview}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="grid gap-px bg-border md:grid-cols-2">
        <article className="bg-white px-6 py-8 md:px-12">
          <p className="text-4xl font-medium tracking-tight tabular-nums">33%</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-500">
            Average share of cited sites that AI Mode and AI Overviews had in
            common on the same searches, in Dodox&apos;s day-one sample of 660
            US-English queries.
          </p>
        </article>
        <article className="bg-white px-6 py-8 md:px-12">
          <p className="text-4xl font-medium tracking-tight tabular-nums">10%</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-500">
            Share of those searches where the two surfaces cited no site in
            common. Rank still mattered, and it did not make the citation sets
            the same.
          </p>
        </article>
      </div>

      <div className="border-t border-border px-6 py-8 md:px-12">
        <p className="max-w-3xl text-[15px] leading-relaxed text-pretty text-zinc-500">
          Those figures come from the day-one comparison in{" "}
          <Link
            href="/blog/google-ai-overview-citation-rank-study"
            className="font-medium text-[#2462ff] underline-offset-4 hover:underline"
          >
            Google AI Overviews: 46% of Cited Sites Had No Top-10 Page
          </Link>
          . For how-to queries, the{" "}
          <Link
            href="/blog/youtube-citations-google-ai-overviews"
            className="font-medium text-[#2462ff] underline-offset-4 hover:underline"
          >
            YouTube citation study
          </Link>{" "}
          found that 83% of 1,777 AI Overviews cited at least one video, which
          is another reason cited sources need their own tracker. Brand tracking
          on other engines lives on the{" "}
          <Link
            href="/features/chatgpt"
            className="font-medium text-[#2462ff] underline-offset-4 hover:underline"
          >
            ChatGPT visibility tracker
          </Link>{" "}
          and the{" "}
          <Link
            href="/features/gemini"
            className="font-medium text-[#2462ff] underline-offset-4 hover:underline"
          >
            Gemini visibility tracker
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
