import Image from "next/image";

import { brand } from "@/components/Home/brand";
import { productShots } from "@/lib/product-shots";

import pitchVisual from "@/public/partnership/agencies/feature-action-plans.webp";
import scoreVisual from "@/public/metrics/allAIGraph.webp";

const wins = [
  {
    title: "3 free co branded client briefs every month",
    body: "Diagnostic pages like dodoxhq.com/r/[client] that open doors in pitches without burning analyst hours.",
  },
  {
    title: "Live 18 prompt ChatGPT and Bing scorecards",
    body: "Show the buyer exactly where they appear, where peers win, and which prompts still have open corridors.",
  },
  {
    title: "Peer teardowns and technical receipts",
    body: "Side by side authority gaps, citation maps, and live site findings that make the retainer feel inevitable.",
  },
] as const;

export default function AgencyPartnerPitch() {
  return (
    <section
      className="w-full rounded-2xl bg-white py-10 sm:py-16 md:py-20"
      aria-labelledby="agency-pitch-heading"
    >
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p
          className="text-xs font-bold tracking-[0.08em] uppercase"
          style={{ color: brand.tertiary }}
        >
          What You Get to Win Pitches
        </p>
        <h2
          id="agency-pitch-heading"
          className="mt-2 text-[1.5rem] leading-tight font-bold tracking-tight sm:text-3xl md:text-[2.25rem]"
          style={{ color: brand.tertiary }}
        >
          Walk into the room with a brief the client can open.
        </h2>
        <p
          className="mx-auto mt-3 max-w-lg text-sm font-medium leading-relaxed sm:mt-4 sm:text-lg"
          style={{ color: brand.body }}
        >
          Every month, three free co branded client diagnostic pages like{" "}
          <span className="font-semibold text-zinc-900">
            dodoxhq.com/r/[client]
          </span>
          , ready to send before the first sales call.
        </p>
      </div>

      <div className="mx-auto mt-8 grid max-w-5xl gap-4 px-6 sm:mt-12 md:grid-cols-2">
        <figure
          className="overflow-hidden rounded-2xl ring-1 ring-black/5"
          style={{ backgroundColor: brand.cream }}
        >
          <div className="relative aspect-16/10">
            <Image
              src={scoreVisual}
              alt={productShots.allAIGraph.alt}
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 32rem"
            />
          </div>
          <figcaption className="border-t border-black/5 px-4 py-3 text-left text-sm font-medium leading-snug text-zinc-700">
            Visibility over time across ChatGPT, Gemini, Perplexity, and peer
            engines, ready to drop into a pitch.
          </figcaption>
        </figure>
        <figure
          className="overflow-hidden rounded-2xl ring-1 ring-black/5"
          style={{ backgroundColor: brand.cream }}
        >
          <div className="relative aspect-16/10">
            <Image
              src={pitchVisual}
              alt={productShots.actionPlans.alt}
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 32rem"
            />
          </div>
          <figcaption className="border-t border-black/5 px-4 py-3 text-left text-sm font-medium leading-snug text-zinc-700">
            Action plans and scorecards your team can send under the agency
            brand.
          </figcaption>
        </figure>
      </div>

      <ol className="mx-auto mt-6 grid max-w-5xl gap-3 px-6 md:grid-cols-3">
        {wins.map((item, index) => (
          <li
            key={item.title}
            className="rounded-2xl border p-5 text-left"
            style={{
              backgroundColor: brand.cream,
              borderColor: `${brand.ink}14`,
            }}
          >
            <p
              className="text-xs font-bold tracking-[0.08em] uppercase"
              style={{ color: brand.tertiary }}
            >
              Pitch kit {index + 1}
            </p>
            <h3 className="mt-2 text-base font-bold tracking-tight text-zinc-900">
              {item.title}
            </h3>
            <p
              className="mt-2 text-sm font-medium leading-relaxed"
              style={{ color: brand.body }}
            >
              {item.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
