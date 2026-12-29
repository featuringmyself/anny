import Image from "next/image";
import Link from "next/link";

import logoImg from "@/public/logo.png";

import AgencyPartnerCta from "./AgencyPartnerCta";
import AgencyPartnerTracking from "./AgencyPartnerTracking";

const economics = [
  {
    label: "Agency pays Dodox",
    value: "₹40k/mo",
    alt: "$500/mo wholesale",
  },
  {
    label: "Agency bills client",
    value: "₹85k to ₹1.5L/mo",
    alt: "$1,500 to $3,000/mo",
  },
  {
    label: "Gross margin",
    value: "50% to 70%",
    alt: "Zero extra headcount",
  },
] as const;

const pitchWins = [
  {
    title: "3 free co branded client briefs every month",
    body: "Diagnostic pages like dodoxhq.com/r/[client] that open doors in pitches without burning analyst hours.",
  },
  {
    title: "Live 18 prompt ChatGPT + Bing scorecards",
    body: "Show the buyer exactly where they appear, where peers win, and which prompts still have open corridors.",
  },
  {
    title: "Peer teardowns and technical receipts",
    body: "Side by side authority gaps, citation maps, and live site findings that make the retainer feel inevitable.",
  },
] as const;

const execution = [
  {
    title: "Third party authority and citation building",
    body: "We earn the corroboration AI models trust: directories, press, and citation surfaces that stick in answers.",
  },
  {
    title: "Technical entity and site fixes",
    body: "Schema, entity clarity, crawl hygiene, and page structure so models can match your clients to buyer intent.",
  },
  {
    title: "Weekly ChatGPT / Perplexity / Bing tracking in DodoxHq",
    body: "Ongoing visibility monitoring your team can white label into client reporting without building an AEO desk.",
  },
] as const;

export default function AgencyPartnerPage() {
  return (
    <main className="min-w-0 overflow-x-hidden bg-[#FAFAF8]">
      <AgencyPartnerTracking />

      <div className="flex items-center justify-between gap-4 border-b border-[#225864]/10 px-6 py-4 md:px-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#11333c] transition hover:opacity-80"
          aria-label="Dodox home"
        >
          <Image
            src={logoImg}
            alt=""
            width={22}
            height={22}
            className="size-[22px] object-contain"
            priority
          />
          <span className="text-lg font-medium tracking-tight">Dodox</span>
        </Link>
        <p className="text-right text-[11px] leading-snug text-[#5c6b73] sm:text-xs">
          Agency Partner Program
        </p>
      </div>

      <section aria-labelledby="agency-hero" className="px-6 pt-12 pb-10 md:px-12 md:pt-16 md:pb-12">
        <p className="mb-3 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
          White label partner offer
        </p>
        <h1
          id="agency-hero"
          className="max-w-3xl text-4xl font-medium tracking-tight text-[#11333c] text-balance md:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
        >
          Sell AI visibility retainers without hiring an AEO team.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5c6b73] text-balance md:text-lg">
          Dodox gives SEO, PR, and B2B growth agencies 3 free co branded client
          pitch briefs every month, plus wholesale execution and DodoxHq
          monitoring at ₹35,000 to ₹50,000/mo ($450 to $600/mo) per client.
        </p>
        <div className="mt-8">
          <AgencyPartnerCta />
        </div>
      </section>

      <section
        aria-labelledby="agency-economics"
        className="border-y border-[#225864]/12 bg-[#F7F7F7]/70"
      >
        <div className="px-6 py-12 md:px-12 md:py-16">
          <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
            Section 1
          </p>
          <h2
            id="agency-economics"
            className="max-w-2xl text-2xl font-medium tracking-tight text-[#11333c] md:text-3xl"
          >
            The Agency Economics
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5c6b73]">
            Clear math on a single client retainer. Your team sells. Dodox
            executes. The margin stays with the agency.
          </p>

          <div className="mt-8 overflow-hidden rounded-2xl border border-[#225864]/15 bg-white">
            <div className="hidden grid-cols-[1.1fr_1fr_1.2fr] border-b border-[#225864]/12 bg-[#11333c] text-white md:grid">
              <div className="px-5 py-3 text-xs font-medium tracking-wide uppercase">
                Step
              </div>
              <div className="px-5 py-3 text-xs font-medium tracking-wide uppercase">
                India
              </div>
              <div className="px-5 py-3 text-xs font-medium tracking-wide uppercase">
                International
              </div>
            </div>
            <div className="divide-y divide-[#225864]/10">
              <div className="grid gap-2 px-5 py-5 md:grid-cols-[1.1fr_1fr_1.2fr] md:items-center md:gap-0">
                <p className="text-sm font-medium text-[#11333c]">
                  Agency pays Dodox (wholesale)
                </p>
                <p className="text-lg font-medium tracking-tight text-[#11333c] tabular-nums">
                  ₹40,000/mo
                </p>
                <p className="text-lg font-medium tracking-tight text-[#11333c] tabular-nums">
                  $500/mo
                </p>
              </div>
              <div className="grid gap-2 px-5 py-5 md:grid-cols-[1.1fr_1fr_1.2fr] md:items-center md:gap-0">
                <p className="text-sm font-medium text-[#11333c]">
                  Agency bills the client
                </p>
                <p className="text-lg font-medium tracking-tight text-[#11333c] tabular-nums">
                  ₹85,000 to ₹1.5L/mo
                </p>
                <p className="text-lg font-medium tracking-tight text-[#11333c] tabular-nums">
                  $1,500 to $3,000/mo
                </p>
              </div>
              <div className="grid gap-2 bg-[#45ab8d]/[0.07] px-5 py-5 md:grid-cols-[1.1fr_1fr_1.2fr] md:items-center md:gap-0">
                <p className="text-sm font-medium text-[#11333c]">
                  Agency gross margin
                </p>
                <p className="text-lg font-medium tracking-tight text-[#2a6b4a] tabular-nums">
                  50% to 70%
                </p>
                <p className="text-sm text-[#5c6b73]">
                  With zero extra headcount
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {economics.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#225864]/12 bg-white px-5 py-4"
              >
                <p className="text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
                  {item.label}
                </p>
                <p className="mt-2 text-xl font-medium tracking-tight text-[#11333c] tabular-nums">
                  {item.value}
                </p>
                <p className="mt-1 text-xs text-[#5c6b73]">{item.alt}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="agency-pitch" className="px-6 py-12 md:px-12 md:py-16">
        <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
          Section 2
        </p>
        <h2
          id="agency-pitch"
          className="max-w-2xl text-2xl font-medium tracking-tight text-[#11333c] md:text-3xl"
        >
          What You Get to Win Pitches
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5c6b73]">
          Every month, three free co branded client diagnostic pages like{" "}
          <span className="font-medium text-[#11333c]">dodoxhq.com/r/[client]</span>
          , ready to send before the first sales call.
        </p>

        <ol className="mt-8 max-w-3xl space-y-3">
          {pitchWins.map((item, index) => (
            <li
              key={item.title}
              className="flex gap-4 rounded-xl border border-[#225864]/12 bg-white p-5"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#11333c] font-mono text-[11px] font-medium text-white">
                {index + 1}
              </span>
              <div className="min-w-0">
                <p className="font-medium text-[#11333c]">{item.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5c6b73]">
                  {item.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="agency-execution"
        className="border-y border-[#225864]/12 bg-[#F7F7F7]/60"
      >
        <div className="px-6 py-12 md:px-12 md:py-16">
          <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
            Section 3
          </p>
          <h2
            id="agency-execution"
            className="max-w-2xl text-2xl font-medium tracking-tight text-[#11333c] md:text-3xl"
          >
            What Dodox Executes Behind the Scenes
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5c6b73]">
            Your agency owns the relationship and the invoice. Dodox runs the
            AEO workstream so you never staff a specialist desk.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {execution.map((item, index) => (
              <article
                key={item.title}
                className="rounded-2xl border border-[#225864]/12 bg-white p-6"
              >
                <p className="font-mono text-[11px] tracking-wide text-[#225864]/45 uppercase">
                  Workstream {index + 1}
                </p>
                <h3 className="mt-2 text-base font-medium tracking-tight text-[#11333c]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5c6b73]">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="agency-cta" className="bg-[#11333c] text-white">
        <div className="px-6 py-14 md:px-12 md:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="agency-cta"
              className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
            >
              Ready to productize AI visibility retainers?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70 text-balance">
              Fifteen minutes to map your first three co branded briefs, wholesale
              pricing, and how DodoxHq reporting lands under your brand.
            </p>
            <div className="mt-8">
              <AgencyPartnerCta />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
