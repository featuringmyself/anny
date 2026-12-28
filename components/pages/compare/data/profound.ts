import type { CompareContent } from "@/components/pages/compare/types";

import { compareMethod, dodoxGlance } from "./shared";

export const profoundCompare: CompareContent = {
  slug: "/compare/profound",
  competitor: "Profound",
  productName: "Profound Enterprise",
  title: "Dodox vs Profound: AI visibility compared",
  description:
    "Dodox vs Profound, checked 20 December 2026. Profound is enterprise-only with up to 11 engines. Dodox publishes monthly prices, an audit, and agency Snapshots.",
  headline: "Both track AI answers. The purchase is an enterprise contract, or a published price.",
  shortAnswer:
    "Profound now sells custom Enterprise plans, with up to 11 answer engines, SSO, SOC 2, an API, and Agents. Dodox publishes Monitoring at $10/mo after a free first month and the Agent at $150/mo, plus a $100 audit and $10 agency Snapshots. Choose Profound for enterprise controls and engine breadth. Choose Dodox for a self-serve start and a published monthly price.",
  prices: {
    dodox: {
      amount: "$10/mo",
      note: "AI Monitoring, after a free first month. The Agent is $150/mo and includes Monitoring.",
    },
    competitor: {
      amount: "Custom quote",
      note: "Enterprise only. Profound publishes no self-serve price for new subscriptions.",
    },
  },
  method: compareMethod,
  products: [
    {
      name: "Dodox",
      body: "Dodox is AI search visibility for marketing teams and agencies. It tracks mentions, citations, and competitor gaps, then points to the next step. Public prices are Monitoring free for the first month, then $10/mo, and the SEO & GEO Agent at $150/mo. No credit card is required to start Monitoring. The audit is $100 or ₹5,000. Snapshots are $10 or ₹500.",
    },
    {
      name: "Profound",
      body: "Profound is an AI marketing platform for brands buying through sales. The pricing page, with an FAQ updated 16 November 2026, lists Enterprise only. It tracks up to 11 answer engines daily, and includes Answer Engine Insights, Agents, Agent Analytics, ChatGPT Shopping, Prompt Volumes, SSO, and SOC 2.",
    },
  ],
  glance: [
    {
      label: "Best for",
      dodox: dodoxGlance.bestFor,
      competitor:
        "Companies that can buy through a sales process and want enterprise controls, a wide engine list, and Agents in one contract.",
    },
    {
      label: "Strengths",
      dodox: dodoxGlance.strengths,
      competitor:
        "Up to 11 engines, including AI Mode and AI Overviews. Daily tracking. API, CSV, and JSON exports. Agent Analytics. ChatGPT Shopping. SSO/SAML and SOC 2. Unlimited seats on the published Enterprise plan.",
    },
    {
      label: "Limitations",
      dodox: dodoxGlance.limitations,
      competitor:
        "No public self-serve price for new subscriptions. Starter and Growth were retired in September 2026. Prompt volume, languages, and regions are custom.",
    },
    {
      label: "Starting price",
      dodox: dodoxGlance.price,
      competitor: "Custom quote. Profound publishes no Enterprise price.",
    },
  ],
  matrix: [
    {
      label: "Brand mentions and competitors",
      dodox: "Yes. Mentions, citations, sentiment, and competitor scorecards.",
      competitor:
        "Yes. Profound says it tracks where and how a brand appears, including citations, sentiment, ranking, and competitive presence.",
    },
    {
      label: "Engines on the current pricing page",
      dodox:
        "Homepage: ChatGPT, Claude, Gemini, DeepSeek, Grok, Perplexity, Google AI Overview, and AI Mode. This page does not claim a wider list than Profound.",
      competitor:
        "Up to 11: ChatGPT, Perplexity, Google AI Mode, Gemini, Grok, DeepSeek, Claude, Google AI Overviews, Exa Search, Muse Spark, and Qwen.",
    },
    {
      label: "AI Mode and AI Overviews",
      dodox: "Yes. Dodox has feature pages for AI Mode, and Snapshots include AI Overviews.",
      competitor: "Yes. Both Google AI Mode and Google AI Overviews are on the Enterprise engine list.",
    },
    {
      label: "How you buy",
      dodox: "Self-serve plans with published monthly prices, plus sales for agencies and managed work.",
      competitor: "Demo and custom Enterprise quote. No public Starter or Growth price for new subscriptions.",
    },
    {
      label: "Enterprise controls",
      dodox: "Not published as SOC 2 or SSO on the Dodox marketing pages.",
      competitor: "SSO/SAML and SOC 2 are listed on the Enterprise plan.",
    },
    {
      label: "Agency entry offer",
      dodox: "Snapshots at $10 or ₹500, and agency workspaces quoted by sales.",
      competitor: "Agency Enterprise is a custom quote. The earlier self-serve agency plan is no longer the public offer.",
    },
  ],
  sections: [
    {
      id: "profound-now",
      heading: "What does Profound sell now?",
      answer:
        "Profound's pricing page lists custom Enterprise only. Starter and Growth were retired in September 2026, according to an FAQ updated 16 November 2026.",
      paragraphs: [
        "That FAQ says the $399 and $499 prices tied to those plans are no longer available for new subscriptions. New buyers request a demo. Enterprise lists daily tracking, up to 11 answer engines, tailored prompt volume, custom languages and regions, all-time history, an API, and unlimited seats.",
        "Profound also sells more than a visibility dashboard. The pricing page includes AI Marketer credits, Agents, Context Manager, Agent Analytics across named domains, ChatGPT Shopping, and Prompt Volumes. A comparison that treats Profound as a thin mention tracker is out of date.",
      ],
    },
    {
      id: "profound-stale",
      heading: "What do older comparisons still get wrong?",
      answer:
        "Pages written earlier in 2026 still quote $99, $399, or $499 self-serve Profound plans. Those are not the prices Profound publishes for new subscriptions.",
      paragraphs: [
        "Profound's own FAQ is the source for the retirement. Third-party writeups can lag a pricing change by months. This page uses the pricing page checked on 20 December 2026, not an older plan card.",
        "The same caution applies to engine counts. Profound's current Enterprise list includes Google AI Mode and Google AI Overviews. A comparison that marks Profound as partial on those surfaces is wrong.",
      ],
    },
    {
      id: "profound-stronger",
      heading: "Where is Profound stronger?",
      answer:
        "Profound is stronger on published engine count, enterprise controls, API access, crawler and shopping analytics, and a sales-led program.",
      paragraphs: [
        "The Enterprise engine list is longer than the engines Dodox names on its homepage. Profound also lists SSO/SAML, SOC 2, a dedicated specialist, and CDN integrations for Agent Analytics. Those are procurement requirements for some companies, and Dodox's marketing pages do not claim them.",
        "Dodox should not win this page by pretending those gaps are small. A team with a security review, a custom research program, or a need for Profound's engine list should buy Profound.",
      ],
    },
    {
      id: "profound-dodox",
      heading: "Where is Dodox the better fit?",
      answer:
        "Dodox is the better fit when the team wants a public price, a self-serve start, a $100 audit, $10 agency Snapshots, and India pricing.",
      paragraphs: [
        "A marketing team can start Monitoring free for the first month, then $10/mo, or buy the Agent at $150/mo with Monitoring included. No credit card is required to start Monitoring. A founder who wants a diagnosis first can buy the audit: 49 prompts, about 5 days, $100 worldwide or ₹5,000 in India. An agency can open a client conversation with a Snapshot at $10 or ₹500.",
        "That is a different purchase from an enterprise contract. It is not a claim that Dodox covers more engines, or that Dodox is the deeper enterprise platform.",
      ],
    },
  ],
  competitorBetter: [
    "The company needs SSO, SOC 2, an API, and a sales-led enterprise contract.",
    "The team needs Profound's engine list, including engines Dodox does not name on its homepage.",
    "The program needs Agent Analytics, ChatGPT Shopping, or Prompt Volumes as published Profound features.",
    "The team has already standardized on Profound, or needs a custom research program more than a published monthly plan.",
  ],
  pricingNote:
    "Checked 20 December 2026. Profound figures are from tryprofound.com/pricing. Dodox figures are from the Dodox pricing, audit, and Snapshot pages.",
  pricing: [
    {
      label: "How price is published",
      dodox: "Public monthly prices on the pricing page.",
      competitor: "Custom quote. No public Enterprise price.",
    },
    {
      label: "Self-serve start",
      dodox: "Monitoring first month free, then $10/mo. Agent $150/mo.",
      competitor: "Starter and Growth retired in September 2026. New plans go through sales.",
    },
    {
      label: "Engines on the buying page",
      dodox: "See the Dodox homepage and Monitoring description. No claim of broader coverage than Profound.",
      competitor: "Up to 11 answer engines on Enterprise, including AI Mode and AI Overviews.",
    },
    {
      label: "Lower-cost entry besides the monthly plan",
      dodox: "Audit $100 or ₹5,000. Snapshot $10 or ₹500.",
      competitor: "No public self-serve trial or snapshot price on the pricing page checked for this comparison.",
    },
  ],
  pickDodox: [
    "The team wants a published monthly price and a self-serve start.",
    "An agency needs Snapshots, or a brand wants the fixed-price audit before a retainer.",
    "The buyer is a marketing team that does not need an enterprise procurement cycle.",
  ],
  pickCompetitor: [
    "The company needs Profound's enterprise controls, engine list, or API.",
    "The team has already standardized on Profound.",
    "The work is a custom research program, and a sales process is acceptable.",
  ],
  useBoth: [
    "An enterprise team can keep Profound for the contracted program and still use a Dodox audit or Snapshot for a narrower question.",
    "An agency can use Dodox Snapshots in pitches and still implement Profound where a client already bought it.",
    "Use both only if the team will reconcile two sets of numbers. Two visibility scores will not match.",
  ],
  faqs: [
    {
      question: "What is the main difference between Dodox and Profound?",
      answer:
        "Both track how brands appear in AI answers. Profound is sold as custom Enterprise, with a wider published engine list and enterprise controls. Dodox publishes monthly prices, a fixed-price audit, and agency Snapshots.",
    },
    {
      question: "Is Profound still available on a self-serve plan?",
      answer:
        "Not for new subscriptions, according to Profound's pricing FAQ updated 16 November 2026. Starter and Growth were retired in September 2026. Current plans are custom Enterprise.",
    },
    {
      question: "Does Dodox cover more engines than Profound?",
      answer:
        "No. Profound's Enterprise pricing page lists up to 11 answer engines. Dodox should not be chosen on a claim of broader model coverage.",
    },
    {
      question: "Who should not pick Dodox?",
      answer:
        "A team that needs Profound's enterprise controls, has already standardized on Profound, or needs a custom research program more than a published monthly plan.",
    },
  ],
  sources: [
    {
      label: "Profound pricing and plan FAQ",
      href: "https://www.tryprofound.com/pricing",
    },
    {
      label: "Dodox pricing",
      href: "https://www.dodoxhq.com/pricing",
    },
    {
      label: "Dodox AI Visibility Intelligence Report",
      href: "https://www.dodoxhq.com/aeo-audit",
    },
    {
      label: "Dodox Snapshots",
      href: "https://www.dodoxhq.com/standings",
    },
  ],
};
