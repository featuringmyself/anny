import Image from "next/image";
import Link from "next/link";

import { brand } from "@/components/Home/brand";

import dashboard from "@/public/features/chatgpt/hero-dashboard.webp";
import mentions from "@/public/features/chatgpt/mention-frequency.webp";
import sources from "@/public/features/chatgpt/data-earned.webp";
import actions from "@/public/features/chatgpt/recommended-actions.webp";

const screens = [
  {
    src: dashboard,
    alt: "Dodox dashboard showing AI visibility across answer engines",
    title: "Mentions and citations, kept separate",
    body: "Dodox records whether a model named the brand, and which URLs the answer cited. A page can be cited without the brand being recommended, and a mention without a citation is a different problem.",
  },
  {
    src: mentions,
    alt: "Visibility chart and rankings table for brand mention frequency",
    title: "The prompts the team chose",
    body: "Tracking follows the buyer questions on the prompt list, with competitor scorecards on the same prompts. The point is a daily reading of those answers, not a generic visibility slogan.",
  },
  {
    src: sources,
    alt: "Earned citation sources that shaped AI answers",
    title: "Which sources shaped the answer",
    body: "Most mentions come from pages the model retrieved: listicles, reviews, community threads, and owned pages. Sources show the URLs behind the answers, including pages that cite a competitor and not you.",
  },
  {
    src: actions,
    alt: "Recommended action card with an impact score and Todo, Skip, and Done controls",
    title: "A next step after the report",
    body: "AI Monitoring is free for the first month, then $50/mo. No credit card required. The SEO & GEO Agent at $300/mo includes Monitoring and ships the work. Teams that want a person on it can buy the $100 audit or managed services from $250/mo.",
  },
] as const;

const offers = [
  {
    href: "/pricing",
    name: "AI Monitoring",
    detail: "First month free, then $50/mo. Mentions, citations, sentiment, and alerts.",
  },
  {
    href: "/pricing",
    name: "SEO & GEO Agent",
    detail: "$300/mo, including Monitoring. Content agent, citation work, and weekly action plans.",
  },
  {
    href: "/aeo-audit",
    name: "Visibility audit",
    detail: "$100 worldwide or ₹5,000 in India. 49 prompts, about 5 days.",
  },
  {
    href: "/standings",
    name: "Agency Snapshots",
    detail: "$10 or ₹500. White-label standing on 25 prompts across ChatGPT, Perplexity, and AI Overviews.",
  },
] as const;

export default function CompareProof() {
  return (
    <section
      className="w-full rounded-2xl bg-white"
      aria-labelledby="compare-proof-heading"
    >
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <h2
          id="compare-proof-heading"
          className="text-center text-[1.75rem] leading-tight font-bold tracking-tight sm:text-3xl"
          style={{ color: brand.tertiary }}
        >
          What Dodox shows after the answer
        </h2>
        <p
          className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed font-medium sm:text-lg"
          style={{ color: brand.body }}
        >
          These are Dodox product screens. They are here so the comparison shows
          the workflow, not only a feature name.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {screens.map((screen) => (
            <article
              key={screen.title}
              className="overflow-hidden rounded-2xl border"
              style={{ borderColor: brand.ink, backgroundColor: brand.sticker }}
            >
              <div className="bg-white px-4 pt-4">
                <Image
                  src={screen.src}
                  alt={screen.alt}
                  className="h-auto w-full rounded-xl"
                  sizes="(min-width: 768px) 28rem, 100vw"
                />
              </div>
              <div className="px-6 py-5">
                <h3
                  className="text-lg font-bold tracking-tight"
                  style={{ color: brand.tertiary }}
                >
                  {screen.title}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed font-medium sm:text-base"
                  style={{ color: brand.bodyStrong }}
                >
                  {screen.body}
                </p>
              </div>
            </article>
          ))}
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {offers.map((offer) => (
            <li key={offer.name}>
              <Link
                href={offer.href}
                className="block rounded-2xl border px-5 py-4"
                style={{ borderColor: brand.ink, backgroundColor: brand.cream }}
              >
                <p className="text-base font-bold tracking-tight text-zinc-900">
                  {offer.name}
                </p>
                <p
                  className="mt-1 text-sm leading-relaxed font-medium"
                  style={{ color: brand.body }}
                >
                  {offer.detail}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
