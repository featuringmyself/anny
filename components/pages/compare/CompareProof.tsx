import Image from "next/image";
import Link from "next/link";

import { brand } from "@/components/Home/brand";

import dashboard from "@/public/features/chatgpt/hero-dashboard.webp";
import mentions from "@/public/features/chatgpt/mention-frequency.webp";
import sources from "@/public/features/chatgpt/data-earned.webp";
import actions from "@/public/features/chatgpt/recommended-actions.webp";

const featured = {
  src: dashboard,
  alt: "Dodox dashboard showing AI visibility across answer engines",
  title: "Mentions and citations, kept separate",
  body: "Dodox records whether a model named the brand, and which URLs the answer cited. A page can be cited without the brand being recommended, and a mention without a citation is a different problem.",
};

const screens = [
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
    body: "AI Monitoring is free for the first month, then $19/mo. No credit card required. The SEO & GEO Agent at $150/mo includes Monitoring and ships the work. Teams that want a person on it can buy the $100 audit or managed services from $250/mo.",
  },
] as const;

const offers = [
  {
    href: "/pricing",
    name: "AI Monitoring",
    detail: "First month free, then $19/mo",
  },
  {
    href: "/pricing",
    name: "SEO & GEO Agent",
    detail: "$150/mo, including Monitoring",
  },
  {
    href: "/aeo-audit",
    name: "Visibility audit",
    detail: "$100 or ₹5,000",
  },
  {
    href: "/standings",
    name: "Agency Snapshots",
    detail: "$10 or ₹500",
  },
] as const;

export default function CompareProof() {
  return (
    <section
      className="w-full overflow-hidden rounded-2xl"
      style={{ backgroundColor: brand.dark }}
      aria-labelledby="compare-proof-heading"
    >
      <div className="mx-auto max-w-3xl px-6 pt-16 text-center sm:pt-20">
        <h2
          id="compare-proof-heading"
          className="text-[1.75rem] leading-tight font-bold tracking-tight text-white sm:text-3xl"
        >
          What Dodox shows after the answer
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed font-medium text-neutral-200/90 sm:text-lg">
          These are Dodox product screens. They are here so the comparison shows
          the workflow, not only a feature name.
        </p>
      </div>

      <div className="mx-auto max-w-5xl px-4 pt-10 pb-16 sm:px-6 sm:pb-20">
        <article className="overflow-hidden rounded-2xl border border-white/10 bg-white">
          <Image
            src={featured.src}
            alt={featured.alt}
            className="h-auto w-full"
            sizes="(min-width: 1024px) 64rem, 100vw"
          />
          <div className="px-6 py-5" style={{ backgroundColor: brand.cream }}>
            <h3
              className="text-lg font-bold tracking-tight"
              style={{ color: brand.tertiary }}
            >
              {featured.title}
            </h3>
            <p
              className="mt-2 text-sm leading-relaxed font-medium sm:text-base"
              style={{ color: brand.bodyStrong }}
            >
              {featured.body}
            </p>
          </div>
        </article>

        <div className="mt-4 grid items-stretch gap-4 md:grid-cols-3">
          {screens.map((screen) => (
            <article
              key={screen.title}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white"
            >
              <div className="relative h-48 bg-[#f6f7f4] sm:h-52">
                <Image
                  src={screen.src}
                  alt={screen.alt}
                  fill
                  className="object-contain p-3"
                  sizes="(min-width: 768px) 20rem, 100vw"
                />
              </div>
              <div className="px-5 py-4">
                <h3
                  className="text-base font-bold tracking-tight"
                  style={{ color: brand.tertiary }}
                >
                  {screen.title}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed font-medium"
                  style={{ color: brand.bodyStrong }}
                >
                  {screen.body}
                </p>
              </div>
            </article>
          ))}
        </div>

        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {offers.map((offer) => (
            <li key={offer.name}>
              <Link
                href={offer.href}
                className="flex h-full flex-col rounded-2xl border border-white/15 px-4 py-4"
                style={{ backgroundColor: brand.cream }}
              >
                <p className="text-sm font-bold tracking-tight text-zinc-900">
                  {offer.name}
                </p>
                <p
                  className="mt-1 text-sm font-medium"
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
