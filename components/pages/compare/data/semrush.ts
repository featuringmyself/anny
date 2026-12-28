import type { CompareContent } from "@/components/pages/compare/types";

import { compareMethod, dodoxGlance } from "./shared";

export const semrushCompare: CompareContent = {
  slug: "/compare/semrush",
  competitor: "Semrush",
  productName: "Semrush AI Visibility",
  title: "Dodox vs Semrush: AI visibility compared",
  description:
    "Dodox vs Semrush AI Visibility Toolkit, checked 20 December 2026. The $99 toolkit is a real AI report. The choice is one marketing suite, or a separate GEO workflow.",
  headline: "Semrush already sells AI visibility. The choice is a suite, or a separate workflow.",
  shortAnswer:
    "The Semrush AI Visibility Toolkit is a real product at $99/mo per domain, with a visibility score, competitor research, prompt research, and 25 daily tracked prompts. Dodox is the fit when AI answers are the workflow and the team wants mention and citation detail plus a path to execution. Keep Semrush when SEO, PPC, content, and social need to sit in one vendor.",
  prices: {
    dodox: {
      amount: "$10/mo",
      note: "AI Monitoring, after a free first month. The Agent is $150/mo and includes Monitoring.",
    },
    competitor: {
      amount: "$99/mo",
      note: "AI Visibility Toolkit, per domain. The pricing page shows this billed annually.",
    },
  },
  method: compareMethod,
  products: [
    {
      name: "Dodox",
      body: "Dodox tracks whether ChatGPT, Gemini, Perplexity, AI Mode, and other named engines mention a brand, which sources they cite, and what to do next. AI Monitoring is free for the first month, then $10/mo. No credit card required. The SEO & GEO Agent is $150/mo and includes Monitoring. Dodox is not an all-in-one marketing suite.",
    },
    {
      name: "Semrush AI Visibility Toolkit",
      body: "Semrush's AI Visibility Toolkit measures how a brand appears in AI answers. The knowledge base lists Visibility Overview, Competitor Research, Prompt Research, Brand Performance, Prompt Tracking, and an AI search site audit. Semrush itself remains a suite for SEO, PPC, content, and social.",
    },
  ],
  glance: [
    {
      label: "Best for",
      dodox: dodoxGlance.bestFor,
      competitor:
        "Teams that want SEO, PPC, content, and social from one vendor, with AI visibility as a report beside that suite.",
    },
    {
      label: "Strengths",
      dodox: dodoxGlance.strengths,
      competitor:
        "A published $99 toolkit. Prompt research with topic volume, difficulty, and intent. Brand performance and sentiment. An AI search site audit. The wider Semrush suite.",
    },
    {
      label: "Limitations",
      dodox: dodoxGlance.limitations,
      competitor:
        "No free trial on the toolkit. 25 tracked prompts on the base toolkit. Each extra user needs another toolkit license. Brand Performance is tied to one domain unless more domains are bought.",
    },
    {
      label: "Starting price",
      dodox: dodoxGlance.price,
      competitor:
        "$99/mo per domain for the AI Visibility Toolkit. The pricing page shows that rate billed annually.",
    },
  ],
  matrix: [
    {
      label: "AI visibility product",
      dodox: "Yes. Mentions, citations, sentiment, alerts, and competitor scorecards.",
      competitor:
        "Yes. AI Visibility Score, mentions, citations, cited pages, and competitor gaps.",
    },
    {
      label: "Engines",
      dodox:
        "Homepage: ChatGPT, Claude, Gemini, DeepSeek, Grok, Perplexity, Google AI Overview, and AI Mode. Monitoring copy names ChatGPT, Gemini, Perplexity, and AI Mode.",
      competitor:
        "Pricing page: ChatGPT, Google AI, Gemini, and Perplexity. Prompt Tracking help text names Google AI Mode and ChatGPT. These are not the same sentence, so this page does not collapse them into one engine count.",
    },
    {
      label: "Published limits",
      dodox: "The pricing page does not publish a prompt or engine cap.",
      competitor:
        "Base toolkit: 1 project, 25 tracked prompts, 1 Brand Performance domain, 300 daily AI Analysis queries, 1,000 daily Prompt Research queries.",
    },
    {
      label: "Refresh",
      dodox: "Ongoing monitoring, with alerts when visibility changes.",
      competitor:
        "Visibility Overview, Competitor Research, and Prompt Research update daily on a rolling basis. Prompt Tracking updates daily. Brand Performance updates weekly.",
    },
    {
      label: "Classic marketing suite",
      dodox: "No. Dodox does not sell PPC, social scheduling, or a full SEO suite.",
      competitor: "Yes. Semrush sells SEO, PPC, content, and social beside the AI toolkit.",
    },
    {
      label: "Seats",
      dodox: "Agency plans quote multi-client workspaces through sales. The public pricing page does not publish a seat price.",
      competitor:
        "Each additional corporate user needs another AI Visibility Toolkit license at $99.",
    },
  ],
  sections: [
    {
      id: "semrush-includes",
      heading: "What does Semrush AI Visibility include?",
      answer:
        "The Semrush AI Visibility Toolkit includes a visibility score, competitor research, prompt research, brand performance, daily prompt tracking, and an AI search site audit.",
      paragraphs: [
        "Semrush describes Visibility Overview as a benchmark of how often a brand appears in AI answers, measured by an AI Visibility Score against top industry competitors. Competitor Research shows prompts and topics where others are cited and you are not. Prompt Research is positioned as keyword research for AI, with topic volume, difficulty, and intent. Brand Performance covers share of voice, sentiment, and narrative, and updates weekly.",
        "Calling that product partial hides what Semrush actually sells. The comparison is about fit and limits, not about whether the toolkit exists.",
      ],
    },
    {
      id: "semrush-limits",
      heading: "What are the published limits?",
      answer:
        "On 20 December 2026, the base toolkit was $99/mo, with 25 tracked prompts, one Brand Performance domain, and no free trial.",
      paragraphs: [
        "The knowledge base says each extra user needs another $99 license, and an extra Brand Performance domain is $99/mo. Fifty more tracked prompts are $60/mo. Semrush One bundles SEO and AI visibility, with 50, 100, or 200 tracked prompts on Starter, Pro+, and Advanced.",
        "Dodox's public plans are Monitoring at $10/mo after a free first month, and the Agent at $150/mo. The Dodox pricing page does not publish a prompt cap, so this page does not invent one to make the seat math look cleaner.",
      ],
    },
    {
      id: "semrush-engines",
      heading: "Which engines does Semrush name?",
      answer:
        "Semrush's AI pricing page names ChatGPT, Google AI, Gemini, and Perplexity. Its Prompt Tracking help text names Google AI Mode and ChatGPT.",
      paragraphs: [
        "Those two Semrush pages are both current sources, and they do not use the same engine list. A buyer who needs a specific engine should check the toolkit page for that engine rather than rely on a single count.",
        "Dodox's homepage names ChatGPT, Claude, Gemini, DeepSeek, Grok, Perplexity, Google AI Overview, and AI Mode. The Monitoring plan description names ChatGPT, Gemini, Perplexity, and AI Mode. The same rule applies: check the engine you need on the current Dodox pages.",
      ],
    },
    {
      id: "semrush-suite",
      heading: "When is the suite the better buy?",
      answer:
        "Semrush is the better buy when one vendor must cover SEO, PPC, content, and social, and AI visibility is one report beside rankings.",
      paragraphs: [
        "That is a real requirement. A team already trained on Semrush, with position tracking, ads research, and client reporting in that account, may not want a second AI tool. The toolkit is also the better fit when prompt research and an AI site audit inside Semrush are enough.",
        "Dodox is the better fit when the team already has SEO tooling and wants AI answers as their own workflow: mentions and citations kept separate, a fixed-price audit, agency Snapshots, or managed execution.",
      ],
    },
  ],
  competitorBetter: [
    "One Semrush contract for SEO, PPC, content, and social is a hard requirement.",
    "The team wants prompt research, brand-performance narratives, and an AI site audit inside the suite it already uses.",
    "AI visibility is a secondary report next to classic rankings, and 25 tracked prompts are enough.",
    "Budget and training already sit in Semrush, and a second login is not worth the switch.",
  ],
  pricingNote:
    "Checked 20 December 2026. Semrush figures are from the AI Visibility pricing page and knowledge base. Dodox figures are from the Dodox pricing page.",
  pricing: [
    {
      label: "AI visibility entry",
      dodox: "AI Monitoring, first month free, then $10/mo. No credit card required.",
      competitor: "$99/mo per domain. Pricing page shows this billed annually. No free trial.",
    },
    {
      label: "Tracked prompts on the entry AI plan",
      dodox: "Not published on the Dodox pricing page.",
      competitor: "25 prompts for Prompt Tracking. 50 more prompts are $60/mo.",
    },
    {
      label: "Extra user",
      dodox: "Not published as a per-seat price on the public pricing page.",
      competitor: "Another $99 toolkit license for each additional corporate user.",
    },
    {
      label: "Execution beyond the report",
      dodox: "Agent at $150/mo, audit at $100 or ₹5,000, managed services from $250/mo.",
      competitor: "The toolkit identifies gaps and recommendations. The wider suite includes content tools. Managed GEO execution is not the toolkit's published offer.",
    },
  ],
  pickDodox: [
    "AI search is the workflow, and the team already has SEO tooling.",
    "The team wants mention and citation detail, then the Agent, the audit, or managed work.",
    "An agency needs Snapshots or a fixed-price audit, not only a suite report.",
  ],
  pickCompetitor: [
    "One vendor for SEO, PPC, content, and social is required.",
    "AI visibility can stay a report beside classic rankings.",
    "The team wants Semrush prompt research and the AI site audit in the account it already runs.",
  ],
  useBoth: [
    "Keep Semrush for the marketing suite, and use Dodox for the AI-answer workflow.",
    "Use Semrush prompt research for topic ideas, then track the chosen buyer prompts in Dodox.",
    "A team can keep Semrush rankings and still buy a Dodox audit when a brand is missing from AI answers.",
  ],
  faqs: [
    {
      question: "What is the main difference between Dodox and Semrush?",
      answer:
        "Semrush is a marketing suite, and its AI Visibility Toolkit is a real add-on for AI answers. Dodox is focused on AI mentions, citations, and the next step. Dodox does not replace Semrush for PPC, social, or classic SEO.",
    },
    {
      question: "Is the $99 Semrush toolkit enough?",
      answer:
        "It can be, if the team wants a visibility score, competitor research, prompt research, and 25 daily tracked prompts inside Semrush. It is a different purchase from a dedicated workflow that also sells an audit, agency Snapshots, and managed execution.",
    },
    {
      question: "Can I use Semrush and Dodox together?",
      answer:
        "Yes. Keep Semrush for SEO and the rest of the suite, and use Dodox when AI answers need their own tracking and follow-up.",
    },
    {
      question: "Who should not pick Dodox?",
      answer:
        "A buyer who needs one Semrush contract and treats AI visibility as secondary to the suite.",
    },
  ],
  sources: [
    {
      label: "Semrush AI Visibility Toolkit pricing",
      href: "https://www.semrush.com/pricing/ai/",
    },
    {
      label: "Semrush AI Visibility knowledge base",
      href: "https://www.semrush.com/knowledge-base/en/articles/18624126-ai-visibility",
    },
    {
      label: "Dodox pricing",
      href: "https://www.dodoxhq.com/pricing",
    },
  ],
};
