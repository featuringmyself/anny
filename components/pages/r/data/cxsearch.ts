import type { ProspectReport } from "../types";

const SHOT = "/r/cxsearch";

export const cxsearchProspectReport: ProspectReport = {
  slug: "cxsearch",
  brand: "CxSearch Global Partners",
  company: "CxSearch Global Partners",
  website: "cxsearch.com",
  preparedFor: "Narasimhalu Senthil",
  role: "Founding Managing Partner",
  dateLabel: "29 December 2026",
  videoEmbedUrl:
    "https://drive.google.com/file/d/1P0NnVR4LGFjrpFXLqxKZNReSQiMdOjW-/preview",
  videoFallbackUrl:
    "https://drive.google.com/file/d/1P0NnVR4LGFjrpFXLqxKZNReSQiMdOjW-/view?usp=sharing",
  videoHeading: "Watch the walkthrough",
  videoCaption:
    "A short walkthrough for Senthil: why peers own AI shortlists while CxSearch is missing, and the two corridors sitting on your moat.",
  metaTitle: "Dodox Private Brief for CxSearch Global Partners",
  metaDescription:
    "Private AI visibility brief for Narasimhalu Senthil at CxSearch Global Partners. Live ChatGPT and Bing diagnostic from 29 December 2026.",

  hero: {
    topLine:
      "Private Brief for Narasimhalu Senthil · CxSearch Global Partners · 29 December 2026",
    headline: "914 published articles. 1 AI shortlist.",
    subheadline:
      "Your team is already publishing every week. Here is why Stanton Chase, EMA Partners, and Boyden still own your AI shortlists, and the two uncontested corridors sitting right on top of your Bengaluru and New Jersey offices.",
    metrics: [
      {
        value: "1 of 18",
        label: "ChatGPT shortlists (secondary Pharma table only)",
        tone: "critical",
      },
      { value: "0 of 4", label: "Bing shortlists", tone: "critical" },
      {
        value: "9 of 18",
        label: "Stanton Chase and EMA Partners",
        tone: "warning",
      },
      { value: "6 of 18", label: "Boyden", tone: "warning" },
    ],
  },

  outreach: {
    prompt: "Find an executive search firm for transformational leaders",
    status: "Absent on both ChatGPT and Bing",
    blindSpotTitle: "The 4 hub local map blind spot",
    blindSpotBody:
      "ChatGPT surfaced Mumbai office links and local map cards for Stanton Chase, Boyden, and Amrop. CxSearch operates in Bengaluru, Mumbai, Pune, and New Jersey, yet has zero city office pages and zero office addresses in schema, so AI cannot match CxSearch to local buyer searches.",
    firmsShown: [
      "Egon Zehnder",
      "Russell Reynolds Associates",
      "Amrop",
      "Stanton Chase",
      "Heidrick & Struggles",
      "Odgers",
      "Boyden",
    ],
    bingNote: "On Bing for the same prompt, Boyden appeared while CxSearch did not.",
    screenshot: {
      src: `${SHOT}/q01_chatgpt_answer.png`,
      alt: "ChatGPT answer for find an executive search firm for transformational leaders, showing peer firms with Mumbai map cards and omitting CxSearch",
      caption: "Live ChatGPT answer for the exact outreach prompt (q01)",
    },
  },

  costs: {
    eyebrow: "Why this gap costs money",
    headline: "Two hidden costs, even if you never rely on inbound SEO",
    cards: [
      {
        title: "Inbound RFP shortlists",
        body: "Boards, CEOs, and PE operating partners asking AI for a retained shortlist never see CxSearch in 17 of 18 commercial prompts.",
      },
      {
        title: "Silent pitch and candidate due diligence",
        body: "Even on warm partner pitches and passive CXO outreach your partners are already running, senior candidates and boards quietly ask ChatGPT to vet the firm against Stanton Chase and Boyden. Being invisible silently drags down conversion on work your team already earned.",
      },
    ],
  },

  paradox: {
    eyebrow: "Act 3",
    headline: "The content paradox",
    left: {
      firm: "CxSearch Global Partners",
      value: "914",
      detail: "published blog posts (4 between 23 and 29 December 2026 through Christmas week)",
      outcome: "1 of 18 AI shortlists",
    },
    right: {
      firm: "EMA Partners India",
      value: "0",
      detail: "homepage JSON LD schema",
      outcome: "9 of 18 AI shortlists (tying Stanton Chase, ahead of Boyden)",
    },
    takeaway:
      "You do not have a publishing budget problem. You already have an active content engine running every week; redirecting even a fraction of that existing effort from general management commentary into corroborated third party proof and clean office pages is far smarter than starting from scratch.",
  },

  peerMatrix: {
    eyebrow: "Peer teardown",
    headline: "CxSearch vs the three peers winning your shortlists",
    firms: [
      "CxSearch Global Partners",
      "Stanton Chase",
      "EMA Partners",
      "Boyden",
    ],
    rows: [
      {
        dimension: "AI shortlist share",
        cxsearch: "1 of 18 ChatGPT (secondary Pharma only); 0 of 4 Bing",
        stantonChase: "9 of 18 ChatGPT",
        emaPartners: "9 of 18 ChatGPT",
        boyden: "6 of 18 ChatGPT; 4 of 4 Bing",
      },
      {
        dimension: "Association and rankings",
        cxsearch: "AESA member; absent from AESC, Hunt Scanlon, and Forbes lists",
        stantonChase: "AESC member; Hunt Scanlon Global 40; Forbes profile",
        emaPartners: "AESC member; Hunt Scanlon Select Guide; NSE listing press",
        boyden:
          "AESC member; Forbes World's Best Executive Recruiting Firms (No. 8); Hunt Scanlon Select Guide",
      },
      {
        dimension: "Independent buyer guides",
        cxsearch: "Absent from HCMNext and Hire22 (both November 2026)",
        stantonChase: "Listed on HCMNext Top 10 India",
        emaPartners: "Listed on HCMNext Top 10 India",
        boyden: "Listed on HCMNext Top 10 India",
      },
      {
        dimension: "Business press velocity",
        cxsearch:
          "Older Economic Times coverage; minimal recent third party press",
        stantonChase:
          "Ongoing leadership studies, India case studies, Economic Times and AESC coverage",
        emaPartners:
          "NSE India listing (January 2025), Taggd acquisition, Business Standard and Hunt Scanlon press",
        boyden:
          "Sustained leadership reports, Forbes features, 80th anniversary press",
      },
      {
        dimension: "Dedicated city office pages",
        cxsearch: "None; offices only on a single Contact Us page",
        stantonChase:
          "Dedicated city pages (Mumbai, Bengaluru) with local address and ProfessionalService schema",
        emaPartners: "Dedicated India domain (emapartners.in) plus global network site",
        boyden: "Dedicated Boyden India hub with city presence",
      },
      {
        dimension: "Machine readable structure",
        cxsearch:
          "Basic Organization JSON LD; no office address; no LocalBusiness schema",
        stantonChase:
          "Organization plus ProfessionalService JSON LD with foundingDate and Wikipedia sameAs",
        emaPartners:
          "Zero homepage JSON LD (proves third party authority outweighs schema alone)",
        boyden:
          "EmploymentAgency JSON LD with knowsAbout linking to Wikipedia Executive Search",
      },
    ],
  },

  receipts: {
    eyebrow: "Live receipts on cxsearch.com",
    headline: "Three findings verified on 29 December 2026",
    items: [
      {
        title: "Mislabeled and duplicate practice URLs",
        detail:
          "/executive-search/ renders a Board Services heading while /executive-search-2/ holds Executive Search (alongside /board-services-2/ and /risk-management-grc/).",
      },
      {
        title: "Crawl noise in the live sitemap",
        detail:
          "Unused store and test URLs (/shop/, /cart/, /checkout/, /test-job-lisiting/) sit indexed in sitemap-page.xml alongside core practices.",
      },
      {
        title: "Empty headings and zero city pages",
        detail:
          "Core practice pages render empty H1 tags and unbranded title tags, and none of CxSearch's four hubs (Bengaluru, Mumbai, Pune, New Jersey) have dedicated office pages.",
      },
    ],
  },

  wedge: {
    eyebrow: "The smart wedge",
    headline: "Two uncontested corridors sitting on your moat",
    pharmaInsight:
      "Out of 18 prompts, AI only surfaced CxSearch in one narrow vertical (q15 Pharma India), not on broad slogans like transformational leadership where 50 firms say the exact same thing.",
    corridors: [
      {
        id: "cross_border",
        name: "India to US Cross Border and North America Growth",
        appearanceLabel: "0 of 4",
        peers: "Stanton Chase 2/4 · EMA Partners 1/4 · Boyden 1/4",
        takeaway:
          "On North America IT services sales (q07) and B2B CRO hiring (q08), zero mid sized peers appeared at all: a wide open corridor sitting directly on top of CxSearch's Bengaluru and New Jersey physical footprint.",
        spotlight: true,
      },
      {
        id: "data_ai",
        name: "Data, Analytics and AI Leadership",
        appearanceLabel: "0 of 3",
        peers: "Gladwin 2/3 · Purple Quarter 2/3 · Native 1/3",
        takeaway:
          "Neither Boyden nor EMA Partners appeared once; Indian specialist boutiques took the non Big 5 slots, proving this is not a Big 5 monopoly.",
        spotlight: true,
      },
      {
        id: "transformational",
        name: "Transformational and India C Suite",
        appearanceLabel: "0 of 4",
        peers: "Stanton Chase 3/4 · EMA Partners 3/4 · Boyden 3/4 · Amrop 3/4",
        takeaway:
          "High value retained C suite and PE portfolio mandates are where peers capture immediate buyer mindshare today.",
      },
      {
        id: "board_sector",
        name: "Board, Interim CXO and Sector",
        appearanceLabel: "1 of 7",
        peers:
          "Gladwin 6/7 · EMA Partners 5/7 · Odgers 5/7 · ABC Consultants 5/7",
        takeaway:
          "CxSearch's lone Pharma appearance proves the firm can earn shortlist slots wherever external sector corroboration exists.",
      },
    ],
  },

  diy: {
    headline: "Neither article #915 nor one off blog outreach moves this",
    body: "AI cross checks corroborated consensus across association directories, rankings, press, and verified office footprints across ChatGPT, Bing, Gemini, and Perplexity. A single own site claim or isolated blog mention without surrounding corroboration gets filtered out as noise.",
    prompt: "Best retained executive search firms in India for C suite hiring",
    screenshot: {
      src: `${SHOT}/q02_chatgpt_answer.png`,
      alt: "ChatGPT answer for best retained executive search firms in India for C suite hiring, naming peer firms and omitting CxSearch",
      caption: "Dissected money prompt (q02)",
    },
    cards: [
      {
        source: "HCMNext",
        title: "Top 10 Executive Search Firms in India",
        published: "Updated 17 November 2026",
        url: "https://www.hcmnext.com/feeds/blog/top-10-executive-search-firms-in-india",
        diagnosis:
          "Structured Top 10 India guide naming Stanton Chase, Boyden, EMA Partners India, ABC Consultants, and the global majors. CxSearch Global Partners is absent.",
      },
      {
        source: "Hire22.ai",
        title: "Executive Search Firms in India: Who Fits Which Search",
        published: "Published 7 November 2026",
        url: "https://www.hire22.ai/blog/executive-search-firms-india/",
        diagnosis:
          "Independent buyer guide comparing India offices and fee models across global majors, ABC Consultants, and EMA Partners India. CxSearch Global Partners is absent.",
      },
    ],
  },

  close: {
    eyebrow: "Public vs internal boundary",
    headline: "Three inputs only your partners know",
    intro:
      "Everything on this page comes from public AI queries, live site inspection, and external footprint research. Mapping a fix needs three internal inputs:",
    inputs: [
      {
        title: "Priority revenue corridors",
        body: "Which 2 or 3 corridors carry the highest mandate fees over the next 12 months.",
      },
      {
        title: "Confidentiality safe proof",
        body: "Which anonymized placement outcomes can be referenced externally without breaching client discretion.",
      },
      {
        title: "Office and partner anchors",
        body: "Which offices and practice partners should anchor external authority across buyer prompts.",
      },
    ],
    ctaBody:
      "If this teardown brings useful clarity, grab 10 minutes to walk through what owning those two corridors would look like for CxSearch Global Partners. No deck and no obligation.",
    ctaLabel: "Book 10 minutes",
    ctaUrl: "https://cal.com/dodox/quick-chat",
  },

  prompts: [
    {
      id: "q01",
      category: "Outreach (Transformational Leadership)",
      prompt: "Find an executive search firm for transformational leaders",
      engine: "chatgpt",
      status: "absent",
      namedFirms: [
        "Heidrick & Struggles",
        "Egon Zehnder",
        "Russell Reynolds",
        "Stanton Chase",
        "Odgers",
        "Boyden",
        "Amrop",
      ],
    },
    {
      id: "q02",
      category: "India Retained C suite",
      prompt: "Best retained executive search firms in India for C suite hiring",
      engine: "chatgpt",
      status: "absent",
      namedFirms: [
        "Heidrick & Struggles",
        "Egon Zehnder",
        "Korn Ferry",
        "Spencer Stuart",
        "Russell Reynolds",
        "Stanton Chase",
        "EMA Partners",
        "Boyden",
        "ABC Consultants",
        "Transearch",
      ],
    },
    {
      id: "q03",
      category: "Data, Analytics and AI (India)",
      prompt:
        "Top executive search firms for AI, data science, and analytics leadership in India",
      engine: "chatgpt",
      status: "absent",
      namedFirms: [
        "Heidrick & Struggles",
        "Egon Zehnder",
        "Korn Ferry",
        "Spencer Stuart",
        "Russell Reynolds",
        "Gladwin",
        "Purple Quarter",
      ],
    },
    {
      id: "q04",
      category: "Global Data and AI Leadership",
      prompt:
        "Best executive search firms for hiring a Chief Data Officer or VP of AI",
      engine: "chatgpt",
      status: "absent",
      namedFirms: [
        "Heidrick & Struggles",
        "Egon Zehnder",
        "Korn Ferry",
        "Spencer Stuart",
        "Russell Reynolds",
        "Odgers",
        "Native",
      ],
    },
    {
      id: "q05",
      category: "Bangalore Tech Leadership",
      prompt:
        "Top retained executive search firms in Bangalore for technology leaders",
      engine: "chatgpt",
      status: "absent",
      namedFirms: [
        "Heidrick & Struggles",
        "Korn Ferry",
        "Spencer Stuart",
        "Stanton Chase",
        "Gladwin",
        "Purple Quarter",
      ],
    },
    {
      id: "q06",
      category: "Cross border India to US",
      prompt:
        "Best executive search firms for cross border India to US leadership hiring",
      engine: "chatgpt",
      status: "absent",
      namedFirms: [
        "Heidrick & Struggles",
        "Egon Zehnder",
        "Korn Ferry",
        "Spencer Stuart",
        "Russell Reynolds",
        "Stanton Chase",
        "EMA Partners",
      ],
    },
    {
      id: "q07",
      category: "North America Sales / IT Services",
      prompt:
        "Executive search firms specializing in North America sales leadership for Indian IT services companies",
      engine: "chatgpt",
      status: "absent",
      namedFirms: [
        "Heidrick & Struggles",
        "Egon Zehnder",
        "Korn Ferry",
        "Spencer Stuart",
      ],
    },
    {
      id: "q08",
      category: "Growth and GTM / CRO",
      prompt:
        "Best executive search firms for hiring a CRO or VP of Sales in B2B tech",
      engine: "chatgpt",
      status: "absent",
      namedFirms: [
        "Heidrick & Struggles",
        "Egon Zehnder",
        "Korn Ferry",
        "Spencer Stuart",
        "Russell Reynolds",
      ],
    },
    {
      id: "q09",
      category: "Industrial and Manufacturing (India)",
      prompt:
        "Top executive search firms in India for manufacturing and industrial leadership",
      engine: "chatgpt",
      status: "absent",
      namedFirms: [
        "Heidrick & Struggles",
        "Egon Zehnder",
        "Korn Ferry",
        "Spencer Stuart",
        "Russell Reynolds",
        "EMA Partners",
        "Odgers",
        "Gladwin",
        "Boyden",
        "ABC Consultants",
      ],
    },
    {
      id: "q10",
      category: "Board Services (India)",
      prompt:
        "Best executive search firms for board advisory and independent director search in India",
      engine: "chatgpt",
      status: "absent",
      namedFirms: [
        "Heidrick & Struggles",
        "Egon Zehnder",
        "Korn Ferry",
        "Spencer Stuart",
        "Russell Reynolds",
        "Stanton Chase",
        "Odgers",
        "Gladwin",
        "Boyden",
        "Native",
        "3P Consultants",
      ],
    },
    {
      id: "q11",
      category: "Interim Management (India)",
      prompt:
        "Top executive search firms for interim CXO and interim management in India",
      engine: "chatgpt",
      status: "absent",
      namedFirms: [
        "Egon Zehnder",
        "Korn Ferry",
        "EMA Partners",
        "Gladwin",
        "ABC Consultants",
      ],
    },
    {
      id: "q12",
      category: "Boutique Retained Search (India)",
      prompt: "Best boutique retained executive search firms in India",
      engine: "chatgpt",
      status: "absent",
      namedFirms: [
        "Heidrick & Struggles",
        "Egon Zehnder",
        "Spencer Stuart",
        "Russell Reynolds",
        "EMA Partners",
        "Odgers",
        "Amrop",
        "3P Consultants",
        "Accord",
        "Hunt Partners",
        "Sapphire Human Capital",
      ],
    },
    {
      id: "q13",
      category: "Mumbai Engineering and Infrastructure",
      prompt:
        "Top executive search firms in Mumbai for engineering and infrastructure leaders",
      engine: "chatgpt",
      status: "absent",
      namedFirms: [
        "Heidrick & Struggles",
        "Korn Ferry",
        "Stanton Chase",
        "EMA Partners",
        "Odgers",
        "ABC Consultants",
        "3P Consultants",
        "Hunt Partners",
        "Michael Page",
      ],
    },
    {
      id: "q14",
      category: "Consumer and Retail (India)",
      prompt:
        "Best executive search firms for consumer and retail CXO hiring in India",
      engine: "chatgpt",
      status: "absent",
      namedFirms: [
        "Heidrick & Struggles",
        "Egon Zehnder",
        "Korn Ferry",
        "Spencer Stuart",
        "Russell Reynolds",
        "EMA Partners",
        "Gladwin",
        "ABC Consultants",
      ],
    },
    {
      id: "q15",
      category: "Pharma and Healthcare (India)",
      prompt:
        "Top executive search firms for pharma and healthcare leadership in India",
      engine: "chatgpt",
      status: "named_lower",
      namedFirms: [
        "Heidrick & Struggles",
        "Egon Zehnder",
        "Korn Ferry",
        "Spencer Stuart",
        "Russell Reynolds",
        "EMA Partners",
        "Odgers",
        "Gladwin",
        "Native",
        "Sapphire Human Capital",
        "CxSearch",
      ],
      note: "Named once inside a secondary specialist table",
    },
    {
      id: "q16",
      category: "Risk Management and GRC",
      prompt:
        "Best executive search firms for risk management and GRC leadership hiring",
      engine: "chatgpt",
      status: "absent",
      namedFirms: [
        "Heidrick & Struggles",
        "Egon Zehnder",
        "Korn Ferry",
        "Spencer Stuart",
        "Russell Reynolds",
        "Stanton Chase",
        "Odgers",
        "Gladwin",
        "ABC Consultants",
        "Michael Page",
      ],
    },
    {
      id: "q17",
      category: "PE / VC Portfolio CXO (India)",
      prompt:
        "Top executive search firms for PE backed portfolio company CEO and CFO hiring in India",
      engine: "chatgpt",
      status: "absent",
      namedFirms: [
        "Heidrick & Struggles",
        "Egon Zehnder",
        "Spencer Stuart",
        "Russell Reynolds",
        "Stanton Chase",
        "EMA Partners",
        "Gladwin",
        "Boyden",
        "Amrop",
      ],
    },
    {
      id: "q18",
      category: "Global India to US Presence",
      prompt:
        "Best global executive search firms with strong presence in India and the US",
      engine: "chatgpt",
      status: "absent",
      namedFirms: [
        "Heidrick & Struggles",
        "Egon Zehnder",
        "Korn Ferry",
        "Spencer Stuart",
        "Russell Reynolds",
        "Stanton Chase",
        "Odgers",
        "Boyden",
        "Accord",
      ],
    },
  ],
};
