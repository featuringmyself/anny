import type { CompareContent } from "@/components/pages/compare/types";

import { compareMethod, dodoxGlance } from "./shared";

export const ahrefsCompare: CompareContent = {
  slug: "/compare/ahrefs",
  competitor: "Ahrefs",
  productName: "Ahrefs Brand Radar",
  title: "Dodox vs Ahrefs: AI visibility compared",
  description:
    "Dodox vs Ahrefs Brand Radar, checked 20 December 2026. Brand Radar already tracks AI mentions. The choice is index research beside SEO, or a daily AI-answer workflow.",
  headline: "Ahrefs already tracks AI mentions. The question is which job you are buying.",
  shortAnswer:
    "Ahrefs Brand Radar tracks brand mentions and citations in AI answers, with a large prompt index and custom prompt packs from $50/mo. Dodox is the fit when the team wants a published monthly workflow on its own buyer prompts, then an audit, a Snapshot, or managed work. Keep Ahrefs when backlinks, keywords, and crawl history are still the main job.",
  prices: {
    dodox: {
      amount: "$19/mo",
      note: "AI Monitoring, after a free first month. The Agent is $150/mo and includes Monitoring.",
    },
    competitor: {
      amount: "From $50/mo",
      note: "Custom prompts. One AI index is $199/mo. All platforms are $699/mo.",
    },
  },
  method: compareMethod,
  products: [
    {
      name: "Dodox",
      body: "Dodox is an AI search visibility product for marketing teams. It tracks whether answer engines name a brand, which sources those answers cite, and how that compares with competitors on the same prompts. AI Monitoring is free for the first month, then $19/mo. No credit card required. The SEO & GEO Agent is $150/mo and includes Monitoring. Dodox is not a classic SEO crawler.",
    },
    {
      name: "Ahrefs Brand Radar",
      body: "Brand Radar is Ahrefs' AI visibility product. The help page describes lookup across a large prompt database, cited pages and domains, share of voice, and custom prompts that can refresh daily, weekly, or monthly. It sits beside Ahrefs' SEO tools for backlinks, keywords, and site audits. Brand Radar can also be bought on its own.",
    },
  ],
  glance: [
    {
      label: "Best for",
      dodox: dodoxGlance.bestFor,
      competitor:
        "Teams that want AI visibility beside Ahrefs SEO data, or a lookup of any brand across a prebuilt prompt index.",
    },
    {
      label: "Strengths",
      dodox: dodoxGlance.strengths,
      competitor:
        "Backlinks, keyword research, and crawl history. A large prompt index with no per-brand setup. YouTube, Reddit, and TikTok brand data in beta. API access for Brand Radar reports.",
    },
    {
      label: "Limitations",
      dodox: dodoxGlance.limitations,
      competitor:
        "The chatbot index refreshes about monthly. The full index is a separate purchase from a basic Ahrefs plan. Claude, Grok, and Muse Spark are custom-prompt only, and those checks cost more.",
    },
    {
      label: "Starting price",
      dodox: dodoxGlance.price,
      competitor:
        "Custom prompts from $50/mo for 2,500 checks. One AI index $199/mo. All platforms $699/mo, including 2,500 custom checks.",
    },
  ],
  matrix: [
    {
      label: "AI mentions and citations",
      dodox: "Yes. Mentions, cited sources, sentiment, and competitor scorecards.",
      competitor:
        "Yes. Brand Radar reports share of voice, mentions, citations, and cited pages.",
    },
    {
      label: "Engines named on the current page",
      dodox:
        "Homepage: ChatGPT, Claude, Gemini, DeepSeek, Grok, Perplexity, Google AI Overview, and AI Mode. Monitoring copy names ChatGPT, Gemini, Perplexity, and AI Mode.",
      competitor:
        "Index and prompts: AI Overviews, AI Mode, ChatGPT, Perplexity, Gemini, Copilot. Custom prompts also list Claude, Grok, and Muse Spark.",
    },
    {
      label: "Prompt method",
      dodox: "The team's own prompt set, tracked as an operating list.",
      competitor:
        "A prebuilt index derived from People Also Ask and the keyword database, plus custom prompts.",
    },
    {
      label: "Refresh",
      dodox: "Built for ongoing monitoring and visibility-shift alerts. The pricing page does not publish a prompt cap.",
      competitor:
        "Custom prompts: daily, weekly, or monthly. Chatbot index: about monthly. AI Overviews: every few days.",
    },
    {
      label: "Classic SEO",
      dodox: "No. Dodox is not a backlink index or a technical crawler.",
      competitor: "Yes. Backlinks, keywords, rank data, and site audit.",
    },
    {
      label: "After the report",
      dodox:
        "Recommended actions, the $150 Agent, a $100 audit, $10 Snapshots, or managed services from $250/mo.",
      competitor:
        "Gap and cited-source reports inside Brand Radar. Ahrefs also sells content and agent tools beside the SEO suite.",
    },
  ],
  sections: [
    {
      id: "ahrefs-tracks-chatgpt",
      heading: "Does Ahrefs track ChatGPT?",
      answer:
        "Yes. Ahrefs Brand Radar tracks ChatGPT mentions and citations, along with other AI platforms named on its help page.",
      paragraphs: [
        "The current Brand Radar help page lists ChatGPT, Perplexity, Gemini, Copilot, Google AI Overviews, and Google AI Mode. Custom prompt tracking also lists Claude, Grok, and Muse Spark, with a higher check cost for those three. Reports include share of voice, mentions, citations, and cited pages.",
        "A comparison that says Ahrefs has no AI mention tracking is out of date. The useful question is what Brand Radar is for, and what a team still needs beside it.",
      ],
    },
    {
      id: "ahrefs-price",
      heading: "What does Brand Radar cost?",
      answer:
        "On 20 December 2026, Ahrefs listed custom prompt tracking from $50/mo, one AI index at $199/mo, and all platforms at $699/mo.",
      paragraphs: [
        "Custom prompt packs are $50/mo for 2,500 checks, $100/mo for 7,000, and $250/mo for 25,000. One check is one prompt on one platform in one location. The all-platforms plan includes 2,500 custom checks. Lite and higher Ahrefs plans include a smaller custom-prompt allowance. Prices can vary by region.",
        "The same help page uses more than one database size. It says Brand Radar covers over 500 million AI prompts, and later says 405+ million search-backed prompts across 7 AI platforms. This page quotes those figures from that help page and does not pick a single number the vendor has not settled.",
      ],
    },
    {
      id: "ahrefs-index-or-prompts",
      heading: "Index or the team's own prompts?",
      answer:
        "The Brand Radar index answers where a brand stands across prompts Ahrefs has already run. Custom prompts track the questions a buyer actually cares about, as often as daily.",
      paragraphs: [
        "Ahrefs builds the index from People Also Ask questions and its keyword database, then stores the AI answers. That is useful for research: type a brand, a competitor, or a category and see mentions without writing a prompt list. The help page says chatbot indexes update about once a month, and AI Overviews update every few days.",
        "Custom prompts are the operating list. A team can refresh them daily, weekly, or monthly. Dodox is built around that second job: the buyer prompts the team chose, whether the brand was named, which URLs were cited, and what changed. Those are different readings. A large monthly index does not replace a daily list, and a daily list does not replace Ahrefs' research index.",
      ],
    },
    {
      id: "ahrefs-keep-seo",
      heading: "Can the team keep Ahrefs for SEO?",
      answer:
        "Yes. Backlinks, keyword research, and crawl history remain Ahrefs' job. Dodox does not replace that toolkit.",
      paragraphs: [
        {
          before:
            "Dodox does not sell a referring-domain index, a keyword database, or a technical site crawler. Teams that already live in Ahrefs for SEO can keep that subscription. The free Dodox ",
          href: "/tools/domain-rating-checker",
          label: "Domain Rating checker",
          after:
            " is a public lookup of Ahrefs Domain Rating. It is not Dodox's AI visibility product.",
        },
        "The overlap is AI answers. If the team only needs a side report inside a tool it already pays for, Brand Radar may be enough. If AI answers are a weekly operating channel, the team still needs a workflow for mentions, citations, and the next action.",
      ],
    },
  ],
  competitorBetter: [
    "The team's primary KPI is still backlinks, keyword gaps, referring domains, and crawl depth.",
    "The team wants to look up any brand or category across a large prebuilt prompt index, with no prompt list to maintain.",
    "The team wants AI visibility in the same Ahrefs workspace as Site Explorer, Keywords Explorer, and Site Audit.",
    "The team needs YouTube, Reddit, or TikTok brand visibility beside the AI answers, which Ahrefs currently offers in beta on paid plans.",
  ],
  pricingNote:
    "Checked 20 December 2026. Ahrefs prices below are from the Brand Radar help page. Dodox prices are from the Dodox pricing page.",
  pricing: [
    {
      label: "Entry AI tracking",
      dodox: "AI Monitoring, first month free, then $19/mo. No credit card required.",
      competitor: "Custom prompts, $50/mo for 2,500 checks. One check is one prompt, one platform, one location.",
    },
    {
      label: "Broader AI research",
      dodox: "SEO & GEO Agent, $150/mo, including Monitoring.",
      competitor: "One AI index $199/mo. All platforms $699/mo, including 2,500 custom checks.",
    },
    {
      label: "One-time diagnosis",
      dodox: "AI Visibility Intelligence Report, $100 or ₹5,000, 49 prompts.",
      competitor: "Not listed as a fixed-price audit on the Brand Radar help page.",
    },
    {
      label: "Agency snapshot",
      dodox: "Snapshot, $10 or ₹500, 25 prompts on ChatGPT, Perplexity, and AI Overviews.",
      competitor: "Brand Radar can look up a prospect brand. It is priced as an index or prompt product, not a $10 snapshot.",
    },
  ],
  pickDodox: [
    "AI answers are a weekly channel, and the team wants mentions and citations on its own buyer prompts.",
    "The team wants a published monthly price, then a path to the Agent, the $100 audit, or managed work.",
    "An agency needs a low-cost white-label Snapshot before a retainer.",
  ],
  pickCompetitor: [
    "Backlinks, keyword research, and technical SEO are still the primary KPI.",
    "The team wants Brand Radar's prebuilt index and Ahrefs' SEO data in one workspace.",
    "AI answer tracking is a research add-on, and a monthly index is enough.",
  ],
  useBoth: [
    "Keep Ahrefs for SEO and index research, and use Dodox for the daily AI-answer workflow.",
    "Use Brand Radar to see category mentions, then track the buyer prompts that matter in Dodox.",
    "An agency can look up a prospect in Brand Radar and still sell a Dodox Snapshot or audit.",
  ],
  faqs: [
    {
      question: "What is the main difference between Dodox and Ahrefs?",
      answer:
        "Ahrefs is an SEO toolkit, and Brand Radar adds AI visibility with a large prompt index and custom prompt tracking. Dodox is built for AI answers: mentions, citations, competitor gaps, and the next step. Dodox does not replace Ahrefs for backlinks or keyword research.",
    },
    {
      question: "Can I use Ahrefs and Dodox together?",
      answer:
        "Yes. A common split is Ahrefs for SEO and Brand Radar research, and Dodox for daily tracking of the team's own prompts, citations, and follow-up work.",
    },
    {
      question: "Does Dodox track the same engines as Brand Radar?",
      answer:
        "Not as a single matched list. Dodox's homepage names ChatGPT, Claude, Gemini, DeepSeek, Grok, Perplexity, Google AI Overview, and AI Mode. Brand Radar's help page names AI Overviews, AI Mode, ChatGPT, Perplexity, Gemini, and Copilot, and adds Claude, Grok, and Muse Spark for custom prompts. Check both pages for the engine you need.",
    },
    {
      question: "Who should not pick Dodox?",
      answer:
        "A team whose main job is still backlinks, keyword gaps, and crawl depth, and for whom AI answers are only a side report inside Ahrefs.",
    },
  ],
  sources: [
    {
      label: "Ahrefs Brand Radar help, including prices and engines",
      href: "https://help.ahrefs.com/en/articles/11064852-what-is-brand-radar-and-how-to-use-it",
    },
    {
      label: "Ahrefs custom prompt tracking help",
      href: "https://help.ahrefs.com/en/articles/13192745-how-to-set-up-custom-prompts-to-track-brand-visibility-in-ai-assistants",
    },
    {
      label: "Dodox pricing",
      href: "https://www.dodoxhq.com/pricing",
    },
  ],
};
