"use client";

import { motion, useReducedMotion } from "motion/react";

import { ExampleBadge } from "./shared";

const examples = [
  {
    id: "b2b-crm",
    vertical: "B2B software",
    brand: "Attio",
    query: "best CRM for growing B2B teams",
    panels: [
      {
        title: "AI Mode",
        logo: "/trackModel/ai_mode-logo.svg",
        summary:
          "AI Mode synthesizes a longer answer with follow-ups. Your brand needs consistent coverage across related prompts, not a single SERP snippet.",
        mentions: [
          { brand: "Attio", position: 1, present: true },
          { brand: "HubSpot", position: 2, present: true },
          { brand: "Salesforce", position: 3, present: true },
        ],
        note: "Mentioned in body · cited 2 sources",
      },
      {
        title: "AI Overview",
        logo: "/trackModel/ai_overview-logo.svg",
        summary:
          "Overviews compress the answer into a short block above classic results. Visibility here is binary: you are in the overview, or you are not.",
        mentions: [
          { brand: "HubSpot", position: 1, present: true },
          { brand: "Salesforce", position: 2, present: true },
          { brand: "Attio", position: 3, present: false },
        ],
        note: "Not in overview · gap vs AI Mode",
      },
    ],
  },
  {
    id: "real-estate",
    vertical: "Real estate",
    brand: "Northline",
    query: "best sales mandate partner for Bengaluru developers",
    panels: [
      {
        title: "AI Mode",
        logo: "/trackModel/ai_mode-logo.svg",
        summary:
          "The longer AI Mode answer names two competing mandate partners and skips Northline, even though the query matches Northline's current offer.",
        mentions: [
          { brand: "UrbanNest", position: 1, present: true },
          { brand: "Plotwise", position: 2, present: true },
          { brand: "Northline", position: 3, present: false },
        ],
        note: "Missing from AI Mode · gap vs Overview",
      },
      {
        title: "AI Overview",
        logo: "/trackModel/ai_overview-logo.svg",
        summary:
          "The Overview shortlist includes Northline. A team that only checked this block would miss the AI Mode gap on the same buyer query.",
        mentions: [
          { brand: "Northline", position: 1, present: true },
          { brand: "UrbanNest", position: 2, present: true },
          { brand: "Plotwise", position: 3, present: true },
        ],
        note: "Named in overview · absent in AI Mode",
      },
    ],
  },
] as const;

export default function AiModeDualPanel() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="border-b" aria-labelledby="ai-mode-dual-heading">
      <div className="border-b px-6 py-8 md:px-12">
        <div className="flex flex-wrap items-center gap-3">
          <h2
            id="ai-mode-dual-heading"
            className="text-2xl font-medium tracking-tight"
          >
            Dual-panel tracker
          </h2>
          <ExampleBadge>Example</ExampleBadge>
        </div>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-500">
          Same query, two Google surfaces. These panels are labelled examples,
          not live customer dashboards. They show how presence, rank, and
          citation gaps can split between AI Mode and AI Overviews.
        </p>
      </div>

      {examples.map((example, exampleIndex) => (
        <div
          key={example.id}
          className={exampleIndex < examples.length - 1 ? "border-b" : ""}
        >
          <div className="flex flex-wrap items-center gap-3 border-b px-6 py-4 md:px-12">
            <ExampleBadge>{example.vertical} example</ExampleBadge>
            <p className="text-sm text-zinc-500">
              Tracking <span className="font-medium text-zinc-800">{example.brand}</span>
              {" · "}
              {example.query}
            </p>
          </div>

          <div className="grid md:grid-cols-2">
            {example.panels.map((panel, index) => (
              <motion.div
                key={`${example.id}-${panel.title}`}
                className={`flex flex-col ${index === 0 ? "border-b md:border-r md:border-b-0" : ""}`}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="flex items-center gap-2 border-b px-6 py-4 md:px-8">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={panel.logo}
                    alt={`${panel.title} logo`}
                    width={100}
                    height={24}
                    className="h-5 w-auto object-contain"
                    draggable={false}
                  />
                  <span className="sr-only">{panel.title}</span>
                </div>

                <div className="flex flex-1 flex-col px-6 py-8 md:px-8">
                  <p className="text-xs font-medium tracking-wide text-zinc-400 uppercase">
                    Query
                  </p>
                  <p className="mt-1 text-base font-medium">{example.query}</p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-500">
                    {panel.summary}
                  </p>

                  <div className="mt-8 border-t">
                    {panel.mentions.map((row) => (
                      <div
                        key={row.brand}
                        className="flex items-center justify-between border-b py-3 text-sm last:border-b-0"
                      >
                        <span className="font-medium">{row.brand}</span>
                        <span
                          className={`tabular-nums ${row.present ? "text-[#2462ff]" : "text-zinc-400"}`}
                        >
                          {row.present ? `#${row.position}` : "Missing"}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p
                    className={`mt-6 text-xs font-medium ${
                      panel.mentions.some((mention) => !mention.present)
                        ? "text-zinc-500"
                        : "text-[#2462ff]"
                    }`}
                  >
                    {panel.note}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
