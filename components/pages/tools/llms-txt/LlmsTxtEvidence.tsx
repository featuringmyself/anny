import Link from "next/link";

import { AI_CRAWL_PATH } from "@/components/pages/tools/ai-crawlability/seo";
import { AI_READINESS_PATH } from "@/components/pages/tools/ai-readiness/seo";
import { llmsTxtEvidence } from "@/components/pages/tools/llms-txt/seo";

const linkClass =
  "font-medium text-zinc-800 underline-offset-4 hover:text-[#2462ff] hover:underline";

export function LlmsTxtEvidence() {
  return (
    <section
      className="border-b border-zinc-200 bg-white px-6 py-16 md:px-10 md:py-24"
      aria-labelledby="llms-evidence-heading"
    >
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-medium text-[#2462ff]">Reality check</p>
        <h2
          id="llms-evidence-heading"
          className="mt-2 max-w-2xl text-3xl font-medium tracking-tight text-zinc-900 md:text-4xl"
        >
          Does llms.txt help AI visibility?
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-600 text-balance sm:text-lg">
          llms.txt does not get a site into ChatGPT, Gemini, or Google AI
          Overviews on its own. It is a 15-minute, harmless file that helps
          coding agents and docs tools find the right pages, so publish it, but
          do not expect it to move AI citations.
        </p>

        <ul className="mt-10 divide-y divide-zinc-200 border-y border-zinc-200">
          {llmsTxtEvidence.map((item) => (
            <li
              key={item.source}
              className="grid gap-2 py-5 md:grid-cols-[180px_1fr] md:gap-8"
            >
              <div>
                <p className="text-xs font-medium tracking-wide text-[#2462ff] uppercase">
                  {item.tier}
                </p>
                <p className="mt-1 text-sm text-zinc-500">
                  {item.source} · {item.date}
                </p>
              </div>
              <p className="text-[15px] leading-relaxed text-zinc-700">
                {item.finding}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-12">
          <div>
            <h3 className="text-lg font-medium text-zinc-900">
              When llms.txt is worth publishing
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              llms.txt earns its keep on developer tools, API products, and
              documentation sites, where coding agents such as Cursor and Claude
              Code fetch it to find the quickstart and reference pages. On
              marketing sites, llms.txt is a low-cost signal of agent
              friendliness rather than a ranking lever.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium text-zinc-900">
              What matters more than llms.txt
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              AI answer engines cite sites they can crawl, that rank in Google
              and Bing, and that other trusted sources mention. Check crawl
              access first with the{" "}
              <Link href={AI_CRAWL_PATH} className={linkClass}>
                AI crawlability checker
              </Link>
              , then brand and citation signals with the{" "}
              <Link href={AI_READINESS_PATH} className={linkClass}>
                AI readiness checker
              </Link>
              .
            </p>
          </div>
        </div>

        <p className="mt-10 text-sm text-zinc-500">
          Read more:{" "}
          <Link href="/blog/llms-txt-google-seo-ai-search" className={linkClass}>
            llms.txt and Google: does it help SEO or AI search?
          </Link>
        </p>
      </div>
    </section>
  );
}
