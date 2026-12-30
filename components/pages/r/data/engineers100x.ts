import type { ProspectReport } from "../types";

const SHOT = "/r/100xengineers";

export const engineers100xProspectReport: ProspectReport = {
  slug: "100xengineers",
  brand: "100xEngineers",
  company: "100xEngineers",
  website: "100xengineers.com",
  preparedFor: "Siddhant Goswami",
  role: "Cofounder and CTO",
  dateLabel: "30 December 2026",
  videoEmbedUrl: null,
  videoFallbackUrl: null,
  videoHeading: "1,150+ alumni. One blogger speaks for them.",
  videoCaption: "Walkthrough for Siddhant Goswami",
  metaTitle: "Dodox Private Brief for 100xEngineers",
  metaDescription:
    "Private AI visibility brief for Siddhant Goswami at 100xEngineers. Live ChatGPT and Claude diagnostic from 29 to 30 December 2026.",
  promptsHeading: "Inspect the six live buyer prompts",

  hero: {
    topLine:
      "Private Brief for Siddhant Goswami · 100xEngineers · 30 December 2026",
    headline: "1,150+ alumni. One blogger speaks for them.",
    subheadline:
      "Six buyer prompts that never named the brand. ChatGPT (logged out) put 100xEngineers on 1 of 21 answers. Claude (signed in, one new chat per prompt) put them on 3 of 6. Never first. Counts are a small sample and directional.",
    metrics: [
      {
        value: "1 of 21",
        label: "ChatGPT answers that named 100xEngineers",
        tone: "critical",
      },
      {
        value: "3 of 6",
        label: "Claude answers that named 100xEngineers",
        tone: "warning",
      },
      {
        value: "Never first",
        label: "in any shortlist we captured",
        tone: "critical",
      },
    ],
  },

  outreach: {
    prompt: "best Generative AI courses for engineers in India",
    status: "ChatGPT 0 of 6 · Claude 0 of 1",
    blindSpotTitle: "Who got named instead",
    blindSpotBody:
      "On the exact prompt from our email, ChatGPT named IIT Kharagpur in 6 of 6 runs, IITM Pravartak in 5, NPTEL in 5, IIT Bombay in 4, and IISc in 3. Across the 15 repeat ChatGPT answers, ChatGPT mostly linked the providers' own course pages (iitkgp.ac.in in 9 of 15).",
    firmsShown: [
      "IIT Kharagpur",
      "IITM Pravartak",
      "NPTEL",
      "IIT Bombay",
      "IISc Bangalore",
    ],
    bingNote:
      "Private bootcamps do win other prompts. On \"best hands on LLM and AI agents bootcamp in India for working developers\", ChatGPT named Interview Kickstart in 4 of 6 runs, not only IITs.",
    screenshot: {
      src: `${SHOT}/chatgpt-A3.png`,
      alt: "ChatGPT answer for best Generative AI courses for engineers in India, naming IIT programmes and omitting 100xEngineers",
      caption:
        "Live ChatGPT answer for the exact email prompt (logged out, 29 to 30 Dec 2026)",
    },
  },

  costs: {
    eyebrow: "What every naming answer leaned on",
    headline: "Four citations. One outside guide.",
    cards: [
      {
        title: "The same page, every time",
        body: "In all 4 answers that named 100xEngineers, the same page was cited: Hitesh Motwani's best AI bootcamps in India guide. Claude reaches a shortlist through that guide. ChatGPT mostly reaches shortlists through providers' own course pages.",
      },
      {
        title: "A separate positioning problem",
        body: "That guide's table files 100xEngineers as best for \"Builders, PMs, founders\". Codebasics gets \"Engineers with 2+ years\". The company's own site sells both a code and a no code track, so the guide is not inventing the mix. The same author's Generative AI and Agentic AI course guides do not mention 100xEngineers. The table still lists Cohort 9 (4 Dec 2026). Current is Cohort 10 (26 Mar 2027).",
      },
    ],
  },

  paradox: {
    eyebrow: "The central insight",
    headline: "Your alumni do not speak in AI answers. One blogger does.",
    left: {
      firm: "100xEngineers",
      value: "1,150+",
      detail: "alumni figure on the company site",
      outcome: "Absent from Trustpilot and major course review sites",
    },
    right: {
      firm: "Hitesh Motwani guide",
      value: "1",
      detail: "outside page cited in every naming answer",
      outcome: "Speaks for the brand in Claude shortlists",
    },
    takeaway:
      "When ChatGPT did name 100xEngineers, it was 4th of 5 on \"best applied generative AI cohort in India for software engineers\". Claude put them 2nd on the same prompt. Claude's own reasons for picking Codebasics first: short, weekend based, built for people who already code, and much cheaper than the long programmes. In that answer Claude also cited 100xengineers.com and gave the correct 26 March 2027 start. The Motwani \"Builders, PMs, founders\" label is a separate positioning problem.",
    screenshot: {
      src: `${SHOT}/chatgpt-p2.png`,
      alt: "ChatGPT listing 100xEngineers Applied GenAI Cohort as item 4, describing it as a builder oriented cohort",
      caption:
        "ChatGPT's one appearance: 4th of 5 on the applied generative AI cohort prompt",
    },
  },

  peerMatrix: {
    eyebrow: "How AI names the field",
    headline: "100xEngineers vs the names that keep winning the shortlist",
    firms: [
      "100xEngineers",
      "Codebasics",
      "IIT / IISc / NPTEL",
      "Private bootcamps",
    ],
    firmLabels: ["100xEngineers", "Codebasics", "IIT branded", "Other private"],
    rows: [
      {
        dimension: "Broad GenAI courses for engineers",
        cells: [
          "0 of 6 ChatGPT · 0 of 1 Claude",
          "Not the default on this prompt",
          "IIT Kharagpur 6/6 · IITM Pravartak 5 · NPTEL 5 · IIT Bombay 4 · IISc 3",
          "Rare on this prompt",
        ],
      },
      {
        dimension: "Applied / live cohort for software engineers",
        cells: [
          "ChatGPT 4th of 5 · Claude 2nd (behind Codebasics) · also Claude 2nd and 3rd on related live / weekend prompts",
          "Claude's first pick: short, weekend based, already codes, cheaper than long programmes; cites 100xengineers.com with 26 Mar 2027 start for 100x",
          "IIT Delhi appears as a certificate option on Claude's applied cohort answer",
          "AIEngg named with less track record noted",
        ],
      },
      {
        dimension: "Hands on LLM and agents bootcamp",
        cells: [
          "Absent on ChatGPT (0 of 6)",
          "Not the lead names we logged",
          "IIT Roorkee 3 · IITM Pravartak 3",
          "Interview Kickstart 4 of 6 · Skillfyme 3 · SkillSprint 3",
        ],
      },
      {
        dimension: "Independent buyer guide label",
        cells: [
          "\"Builders, PMs, founders\" on the Motwani bootcamp table",
          "\"Engineers with 2+ years\" on the same table",
          "Own course pages dominate ChatGPT citations",
          "Private providers already clear ChatGPT's hands on shortlist",
        ],
      },
      {
        dimension: "Independent proof AI can cite",
        cells: [
          "Very little independent feedback; testimonials read as self published",
          "Trustpilot presence; labeled \"Engineers with 2+ years\" on the Motwani table",
          "Institute reputation and official calendars",
          "Varies by provider; some have third party reviews",
        ],
      },
    ],
  },

  receipts: {
    eyebrow: "When a buyer already knows the brand",
    headline: "What Claude says on a direct review prompt",
    items: [
      {
        title: "Two refund pages, two stories",
        detail:
          "/p-refund-policy says \"All payments are final and non-refundable.\" and does not name the product it covers. /refund says requests are considered within the first 2 live classes, case by case. Both carry the same title as the cohort homepage. Claude cited /p-refund-policy and wrote \"since you can't get your money back.\" ChatGPT cited /refund instead.",
        links: [
          {
            label: "/p-refund-policy",
            url: "https://www.100xengineers.com/p-refund-policy",
          },
          {
            label: "/refund",
            url: "https://www.100xengineers.com/refund",
          },
        ],
      },
      {
        title: "Missing independent proof",
        detail:
          "Claude: \"I found very little independent feedback on 100xEngineers... Much of what turned up is the company describing itself.\" ChatGPT: most easily accessible testimonials are self published rather than independently verified. No student reviews found on Trustpilot or major course review sites. There is an editorial review on aicoursereview.com and there are Reddit threads, so this is not \"zero reviews anywhere\".",
      },
      {
        title: "Site signals the assistants bump into",
        detail:
          "Sitemap has 17 URLs: no syllabus, topic, comparison or course detail pages; includes /page, /test, /pulse-oops, /pulse-thankyou. Homepage title and H1 do not say Generative AI, India, or cohort (the body does). No structured data on the homepage. ChatGPT also cited the old /us page (temporary 302). Claude cited a staging Framer copy on a comparison question.",
      },
    ],
    screenshot: {
      src: `${SHOT}/claude-p9.png`,
      alt: "Claude review of 100xEngineers Applied AI cohort noting little independent feedback and a non refundable payment policy",
      caption:
        "Claude on \"100xEngineers Applied AI cohort review\" (signed in, new chat, web search on)",
    },
  },

  wedge: {
    eyebrow: "Our read",
    headline: "Where 100xEngineers can win first",
    insightLead: "Why on site SEO edits alone will not settle this.",
    insightBody:
      "Claude already reads 100xengineers.com (including the correct Cohort 10 date) and still ranks on fit and price. Separately, an outside guide still files the brand under \"Builders, PMs, founders\", and both assistants ask for independent proof. Cleaning titles and the sitemap helps discovery. It does not settle those gaps.",
    corridors: [
      {
        id: "applied_live",
        name: "Applied, live, code first cohorts for working engineers",
        appearanceLabel: "2nd / 2nd / 3rd",
        peers: "Claude already places 100xEngineers here, behind Codebasics",
        takeaway:
          "Closest corridor. Claude already puts them 2nd, 2nd and 3rd on applied, live switch, and weekend cohort prompts.",
        spotlight: true,
        spotlightLabel: "Our read · closest",
      },
      {
        id: "hands_on_agents",
        name: "Hands on LLM and AI agents bootcamps",
        appearanceLabel: "Open slot",
        peers: "Interview Kickstart · Skillfyme · SkillSprint already clear ChatGPT",
        takeaway:
          "Next. Private providers already make ChatGPT's list here, so the slot is not reserved for IITs.",
        spotlight: true,
        spotlightLabel: "Our read · next",
      },
      {
        id: "broad_genai",
        name: "Broad \"best Generative AI courses\"",
        appearanceLabel: "Later",
        peers: "IIT Kharagpur · IITM Pravartak · NPTEL · IIT Bombay · IISc",
        takeaway:
          "Held by institute branded programmes on the exact email prompt. Win the applied corridors before contesting this one.",
      },
    ],
  },

  diy: {
    headline: "On site edits are necessary. They are not sufficient.",
    body: "On the applied cohort prompt, Claude picked Codebasics first for its own reasons: short, weekend based, built for people who already code, and much cheaper than the long programmes. In the same answer Claude cited 100xengineers.com and gave the correct 26 March 2027 start. Separately, the Motwani guide still files 100xEngineers under \"Builders, PMs, founders\". The company's own site sells both a code and a no code track, so that mix is not invented by the guide. Conflicting refund pages and thin independent proof are still what a buyer hears when they ask for a review.",
    prompt: "best applied generative AI cohort in India for software engineers",
    screenshot: {
      src: `${SHOT}/claude-p2.png`,
      alt: "Claude ranking Codebasics first for being short, weekend based, built for people who already code, and cheaper, with 100xEngineers second and citing 100xengineers.com",
      caption:
        "Claude: Codebasics first on fit and price; 100xEngineers second with site citation and 26 Mar 2027 start",
    },
    cards: [
      {
        source: "Hitesh Motwani",
        title: "Best AI Bootcamps in India",
        published: "Still lists Cohort 9 · 4 Dec 2026",
        url: "https://hiteshmotwani.com/best-ai-bootcamps-in-india/",
        diagnosis:
          "Cited in all 4 answers that named 100xEngineers. Separate from Claude's ranking reasons: table files 100xEngineers as \"Builders, PMs, founders\" and Codebasics as \"Engineers with 2+ years\". The site itself sells code and no code tracks. Current cohort is Cohort 10, 26 Mar 2027.",
      },
    ],
  },

  close: {
    eyebrow: "Public data vs what only you know",
    headline: "Three inputs only the team can answer",
    intro:
      "Everything on this page comes from public ChatGPT and Claude answers, live site inspection, and the outside guide those answers cite. Mapping a fix needs three internal inputs:",
    inputs: [
      {
        title: "Which learner matters most for Cohort 10",
        body: "Engineers, or founders and PMs. That choice decides whether the Motwani \"Builders, PMs, founders\" label is a mismatch or a feature.",
      },
      {
        title: "Which alumni outcomes can be published and verified",
        body: "Both assistants ask for independent proof. The gap is not \"zero stories\". It is stories AI can cite without relying on the company describing itself.",
      },
      {
        title: "Which refund policy applies to which product",
        body: "Claude is already quoting /p-refund-policy to buyers. Aligning the two pages removes a contradiction the assistants currently amplify.",
      },
    ],
    ctaBody:
      "If this read is useful, grab 10 minutes to calibrate which corridor matters for Cohort 10. No deck and no obligation.",
    ctaLabel: "Book 10 minutes",
    ctaUrl: "https://cal.com/dodox/quick-chat",
  },

  prompts: [
    {
      id: "q01",
      category: "Exact email prompt",
      prompt: "best Generative AI courses for engineers in India",
      engine: "chatgpt",
      status: "absent",
      namedFirms: [
        "IIT Kharagpur",
        "IITM Pravartak",
        "NPTEL",
        "IIT Bombay",
        "IISc",
      ],
      note: "ChatGPT 0 of 6 · Claude 0 of 1",
    },
    {
      id: "q02",
      category: "Hands on LLM and agents",
      prompt:
        "best hands on LLM and AI agents bootcamp in India for working developers",
      engine: "chatgpt",
      status: "absent",
      namedFirms: [
        "Interview Kickstart",
        "IIT Roorkee",
        "IITM Pravartak",
        "Skillfyme",
        "SkillSprint",
      ],
      note: "ChatGPT 0 of 6 · private bootcamps do clear this shortlist",
    },
    {
      id: "q03",
      category: "Agentic AI for developers",
      prompt: "best Agentic AI courses in India for developers",
      engine: "chatgpt",
      status: "absent",
      namedFirms: ["IITM Pravartak", "IIT Patna", "IIT Kharagpur"],
      note: "ChatGPT 0 of 6",
    },
    {
      id: "q04",
      category: "Applied generative AI cohort",
      prompt:
        "best applied generative AI cohort in India for software engineers",
      engine: "chatgpt",
      status: "named_lower",
      namedFirms: ["Codebasics", "100xEngineers", "IIT Delhi"],
      note: "ChatGPT 4th of 5 · Claude 2nd behind Codebasics",
    },
    {
      id: "q05",
      category: "Live AI engineering switch",
      prompt:
        "best live AI engineering course in India to switch into AI roles",
      engine: "claude",
      status: "named_lower",
      namedFirms: ["Codebasics", "100xEngineers", "AIEngg"],
      note: "ChatGPT absent · Claude 2nd behind Codebasics",
    },
    {
      id: "q06",
      category: "Weekend Generative AI cohort",
      prompt:
        "best weekend Generative AI cohort for working software engineers in India",
      engine: "claude",
      status: "named_lower",
      namedFirms: ["100xEngineers"],
      note: "ChatGPT absent · Claude 3rd",
    },
  ],
};
