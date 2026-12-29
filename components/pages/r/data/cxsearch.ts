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
  videoEmbedUrl: null,
  videoCaption:
    "90 second walkthrough for Senthil: why Stanton Chase, EMA Partners, and Boyden win AI shortlists while CxSearch is missing",
  metaTitle: "Dodox AI Visibility Diagnostic for CxSearch Global Partners",
  metaDescription:
    "Private AI visibility diagnostic and peer competitor teardown for Narasimhalu Senthil at CxSearch Global Partners. Live ChatGPT and Bing audit from 29 December 2026.",
  hero: {
    eyebrow: "AI Visibility Diagnostic and Peer Competitor Teardown",
    headline:
      "Why Stanton Chase, EMA Partners and Boyden Win AI Executive Search Shortlists While CxSearch Does Not",
    subheadline:
      "A live diagnostic across 18 executive search buyer prompts on ChatGPT, 4 cross checks on Bing, and a side by side teardown of cxsearch.com and its third party authority footprint against three realistic peer firms.",
  },
  outreach: {
    eyebrow: "Starting with the exact prompt from our email",
    headline: "Transformational leaders, tested live",
    prompt: "Find an executive search firm for transformational leaders",
    status: "Absent on both ChatGPT and Bing",
    firmsShown: [
      "Egon Zehnder",
      "Russell Reynolds Associates",
      "Amrop",
      "Stanton Chase",
      "Heidrick & Struggles",
      "Odgers",
      "Boyden",
    ],
    bingNote: "Boyden appeared on Bing; CxSearch did not.",
    whatHappened:
      "This is the exact prompt referenced in our email. Even though cxsearch.com states on its homepage that CxSearch partners with organizations to hire transformational leadership, ChatGPT recommended Egon Zehnder, Russell Reynolds, Amrop, Stanton Chase, and Heidrick & Struggles, and paired those names with Mumbai office links and local business map cards. Under Stanton Chase, ChatGPT explicitly noted that the firm positions itself around finding transformational leaders and linked its Mumbai office page directly.",
    screenshot: {
      src: `${SHOT}/q01_chatgpt_answer.png`,
      alt: "ChatGPT answer for find an executive search firm for transformational leaders, showing peer firms and Mumbai map cards while omitting CxSearch",
      caption: "Live ChatGPT answer for the outreach prompt (q01)",
    },
  },
  tally: {
    headline: "The 3 line tally",
    summary: [
      "Across 18 live ChatGPT buyer prompts spanning CxSearch Global Partners core practices, every single prompt returned a shortlist of named executive search firms.",
      "CxSearch Global Partners ranked first 0 times, appeared once in a secondary specialist table for Pharma and Healthcare in India, and was absent in 17 of 18 prompts (94.4 percent). On Bing across the top 4 prompts, CxSearch appeared 0 of 4 times while Boyden appeared 4 of 4.",
      "This is not a Big 5 monopoly: mid sized networks and Indian boutiques won shortlist slots consistently, led by Stanton Chase (9 of 18), EMA Partners (9 of 18), Odgers (9 of 18), Gladwin (9 of 18), Boyden (6 of 18), and ABC Consultants (6 of 18).",
    ],
    stats: [
      { label: "Rank #1 on ChatGPT", value: "0", tone: "critical" },
      { label: "Named on ChatGPT", value: "1 of 18", tone: "warning" },
      { label: "Absent on ChatGPT", value: "17 of 18", tone: "critical" },
      { label: "Named on Bing", value: "0 of 4", tone: "critical" },
    ],
    peers: [
      { name: "Stanton Chase", count: 9, total: 18 },
      { name: "EMA Partners", count: 9, total: 18 },
      { name: "Odgers", count: 9, total: 18 },
      { name: "Gladwin", count: 9, total: 18 },
      { name: "Boyden", count: 6, total: 18 },
      { name: "ABC Consultants", count: 6, total: 18 },
    ],
    bingNote:
      "Bing cross check on the 4 highest intent prompts: CxSearch Global Partners 0 of 4. Boyden 4 of 4.",
  },
  lanes: {
    eyebrow: "Practice by practice visibility map",
    headline: "18 live prompts across 4 commercial lanes",
    intro:
      "Grouped by the corridors that matter commercially for CxSearch. Two lanes are wide open for a credible specialist firm.",
    items: [
      {
        id: "transformational_csuite",
        name: "Transformational Leadership and India C Suite Retained Search",
        promptsTested: 4,
        cxsearchAppearances: 0,
        appearanceLabel: "0 of 4",
        peers: [
          { firm: "Stanton Chase", count: 3, outOf: 4 },
          { firm: "EMA Partners", count: 3, outOf: 4 },
          { firm: "Boyden", count: 3, outOf: 4 },
          { firm: "Amrop", count: 3, outOf: 4 },
          { firm: "Odgers", count: 2, outOf: 4 },
        ],
        takeaway:
          "High value retained C suite and PE portfolio mandates are where peers capture immediate buyer mindshare. On the boutique retained search prompt alone, 8 mid sized and Indian boutiques were shortlisted while CxSearch was omitted.",
        winnability: "High priority, competitive peer lane",
        highlight: "priority",
      },
      {
        id: "data_ai_tech",
        name: "Data, Analytics, AI and Bengaluru Tech Leadership",
        promptsTested: 3,
        cxsearchAppearances: 0,
        appearanceLabel: "0 of 3",
        peers: [
          { firm: "Gladwin", count: 2, outOf: 3 },
          { firm: "Purple Quarter", count: 2, outOf: 3 },
          { firm: "Stanton Chase", count: 1, outOf: 3 },
          { firm: "Odgers", count: 1, outOf: 3 },
          { firm: "Native", count: 1, outOf: 3 },
        ],
        takeaway:
          "Neither Boyden nor EMA Partners appeared once in this lane. Specialist Indian firms like Gladwin, Purple Quarter, and Native won the non Big 5 slots. For a Bengaluru headquartered firm with a dedicated Data, Analytics and AI practice, this is one of the cleanest winnable lanes.",
        winnability: "Most immediately winnable lane",
        highlight: "winnable",
      },
      {
        id: "cross_border_us_sales",
        name: "India to US Cross Border and North America Growth Leadership",
        promptsTested: 4,
        cxsearchAppearances: 0,
        appearanceLabel: "0 of 4",
        peers: [
          { firm: "Stanton Chase", count: 2, outOf: 4 },
          { firm: "EMA Partners", count: 1, outOf: 4 },
          { firm: "Boyden", count: 1, outOf: 4 },
          { firm: "Odgers", count: 1, outOf: 4 },
          { firm: "Accord", count: 1, outOf: 4 },
        ],
        takeaway:
          "On North America sales leadership for Indian IT services and B2B CRO hiring, zero mid sized peers broke into the shortlist and ChatGPT defaulted solely to the Big 5. With offices spanning Bengaluru, Mumbai, Pune, and New Jersey plus 80 cross border appointments, CxSearch sits on an uncontested peer corridor.",
        winnability: "Uncontested peer corridor",
        highlight: "winnable",
      },
      {
        id: "board_interim_sectors",
        name: "Board Services, Interim CXO and Sector Practices",
        promptsTested: 7,
        cxsearchAppearances: 1,
        appearanceLabel: "1 of 7",
        peers: [
          { firm: "Gladwin", count: 6, outOf: 7 },
          { firm: "EMA Partners", count: 5, outOf: 7 },
          { firm: "Odgers", count: 5, outOf: 7 },
          { firm: "ABC Consultants", count: 5, outOf: 7 },
          { firm: "Stanton Chase", count: 3, outOf: 7 },
          { firm: "Boyden", count: 2, outOf: 7 },
        ],
        takeaway:
          "Mid sized and Indian boutiques dominate sector and board shortlists here. CxSearch already broke into Pharma and Healthcare in India alongside EMA Partners, Native, and Gladwin, proving the firm can earn shortlist slots wherever external sector corroboration exists.",
        winnability: "Proven winnable (already 1 of 7)",
        highlight: "proven",
      },
    ],
  },
  peerMatrix: {
    eyebrow: "Side by side peer competitor teardown",
    headline:
      "What separates CxSearch from Stanton Chase, EMA Partners, and Boyden",
    intro:
      "Verified live on 29 December 2026. Instead of comparing CxSearch to Korn Ferry or Egon Zehnder, we tore down the exact signals that separate CxSearch Global Partners from three realistic peers winning your shortlists.",
    firms: [
      "CxSearch Global Partners",
      "Stanton Chase",
      "EMA Partners",
      "Boyden",
    ],
    rows: [
      {
        dimension: "ChatGPT shortlist rate (18 prompts)",
        cxsearch: "1 of 18 (5.6 percent; secondary table in Pharma only)",
        stantonChase: "9 of 18 (50.0 percent)",
        emaPartners: "9 of 18 (50.0 percent)",
        boyden: "6 of 18 (33.3 percent; 4 of 4 on Bing)",
      },
      {
        dimension: "Global association directory",
        cxsearch: "AESA member (aesa.info); not listed on AESC",
        stantonChase: "Active AESC member with frequent aesc.org member news",
        emaPartners: "Active AESC member with aesc.org India and global coverage",
        boyden: "Active AESC member with aesc.org thought leadership and news",
      },
      {
        dimension: "Industry rankings and major guides",
        cxsearch:
          "Absent from Hunt Scanlon and Forbes lists; basic profiles on Clutch and RevenueBase",
        stantonChase:
          "Hunt Scanlon Global 40, Forbes company profile, regular Hunt Scanlon coverage",
        emaPartners:
          "Hunt Scanlon Select Guide profile and recurring expansion and acquisition coverage",
        boyden:
          "Forbes World's Best Executive Recruiting Firms (ranked No. 8 on inaugural list) and Hunt Scanlon Select Guide",
      },
      {
        dimension: "Recent business press and milestone velocity",
        cxsearch:
          "Older Economic Times articles (partner appointment and Prospect Partners merger); minimal recent third party press",
        stantonChase:
          "Ongoing global leadership studies, India country case studies, Economic Times and AESC coverage",
        emaPartners:
          "First executive search firm listed on NSE India (January 2025) plus Taggd acquisition; wide Business Standard, Hunt Scanlon, and AESC press",
        boyden:
          "Sustained global leadership trend reports, Forbes features, and 80th anniversary press",
      },
      {
        dimension: "Independent Indian buyer guides cited by AI",
        cxsearch: "Absent from HCMNext (November 2026) and Hire22 (November 2026)",
        stantonChase: "Listed on HCMNext Top 10 India guide",
        emaPartners: "Listed on HCMNext Top 10 India guide",
        boyden: "Listed on HCMNext Top 10 India guide",
      },
      {
        dimension: "Dedicated India city office pages",
        cxsearch: "None; offices live only on a single Contact Us page",
        stantonChase:
          "Dedicated city pages (Mumbai, Bengaluru) with local address and ProfessionalService schema",
        emaPartners:
          "Dedicated India domain (emapartners.in) alongside its global network site",
        boyden: "Dedicated Boyden India hub (boyden.com/india/) with city presence",
      },
      {
        dimension: "Machine readable schema and entity links",
        cxsearch:
          "Basic Organization JSON LD with zero office address, no LocalBusiness schema, and only 4 social sameAs links",
        stantonChase:
          "Organization plus ProfessionalService JSON LD with foundingDate and Wikipedia sameAs",
        emaPartners:
          "Zero homepage JSON LD (proves third party authority outweighs schema alone)",
        boyden:
          "EmploymentAgency JSON LD with knowsAbout linking directly to Wikipedia Executive Search and Interim Management",
      },
    ],
    paradox: {
      headline: "The content volume paradox",
      body: "cxsearch.com already has 914 published blog posts, including articles from this week, yet earned 1 shortlist appearance. EMA Partners India has zero homepage JSON LD and still wins 9 of 18 prompts. Publishing more posts on your own site is clearly not the bottleneck.",
      left: { value: "914", label: "CxSearch blog posts · 1 shortlist" },
      right: { value: "0", label: "EMA homepage JSON LD · 9 shortlists" },
    },
  },
  siteFindings: {
    eyebrow: "Live technical and content teardown",
    headline: "Four concrete findings on cxsearch.com",
    intro:
      "Verified live on 29 December 2026. Calm facts about crawl and structure, not a critique of the brand.",
    items: [
      {
        title: "914 published blog posts yet 1 shortlist appearance",
        detail:
          "cxsearch.com already publishes frequently, with 914 posts in its post sitemap including articles dated 23, 24, 28, and 29 December 2026. Most cover general management commentary rather than practice specific buyer proof. This confirms that publishing more blog posts on cxsearch.com is not the missing lever.",
      },
      {
        title: "Duplicate core practice URLs and mislabeled pages in the sitemap",
        detail:
          "The live page sitemap (89 URLs) indexes duplicate versions of core practices: /executive-search/ alongside /executive-search-2/, /board-services/ alongside /board-services-2/, /risk-management/ alongside /risk-management-grc/, and three separate healthcare pages. Even more striking, /executive-search/ currently displays a Board Services partner heading while /executive-search-2/ holds the actual Executive Search overview.",
      },
      {
        title: "Unfinished test and unused ecommerce pages exposed to crawlers",
        detail:
          "The live page sitemap indexes /shop/, /cart/, /checkout/, /my-account/, /new-check/, and /test-job-lisiting/, while sitemap.xml exposes internal WordPress theme and code snippet sitemaps. Crawlers waste budget on clutter instead of clean practice and office entities.",
      },
      {
        title: "Empty H1 headings, unbranded page titles, and missing city pages",
        detail:
          "Core pages including /executive-search/, /executive-search-2/, /who-are-we/, and /geography-focus/ render empty H1 tags and omit CxSearch from their title tags. There are no dedicated Bengaluru, Mumbai, Pune, or New Jersey office pages, and Organization schema carries no office addresses. On the transformational leaders prompt, ChatGPT rewarded firms with clear city pages and local business profiles.",
      },
    ],
  },
  citations: {
    eyebrow: "Citation proof",
    headline: "The third party guides ChatGPT actually pulls",
    intro:
      "On the retained C suite India prompt, ChatGPT shortlisted peers and cited independent buyer guides. HCMNext and Hire22 recur across prompts because they sit on top of a wider AESC and Hunt Scanlon consensus layer, not because a firm emailed one blog.",
    prompt: "Best retained executive search firms in India for C suite hiring",
    screenshot: {
      src: `${SHOT}/q02_chatgpt_answer.png`,
      alt: "ChatGPT answer for best retained executive search firms in India for C suite hiring, naming peer firms and omitting CxSearch Global Partners",
      caption: "Live ChatGPT answer for the dissected money prompt (q02)",
    },
    cards: [
      {
        source: "HCMNext",
        title: "Top 10 Executive Search Firms in India",
        published: "Updated 17 November 2026",
        url: "https://www.hcmnext.com/feeds/blog/top-10-executive-search-firms-in-india",
        diagnosis:
          "A structured comparison table and quick answer block naming 10 firms with verified India office cities and founding years. It puts Stanton Chase and Boyden alongside EMA Partners India, ABC Consultants, and the five global majors. CxSearch Global Partners is absent.",
      },
      {
        source: "Hire22.ai",
        title: "Executive Search Firms in India: Who Fits Which Search",
        published: "Published 7 November 2026",
        url: "https://www.hire22.ai/blog/executive-search-firms-india/",
        diagnosis:
          "An independent buyer guide comparing India offices, usual mandates, and retained versus contingency fee models across Egon Zehnder, Spencer Stuart, Heidrick & Struggles, Korn Ferry, ABC Consultants, and EMA Partners India. CxSearch Global Partners is absent.",
      },
    ],
  },
  diy: {
    eyebrow: "Dual DIY preemption",
    headline: "Why neither website edits nor one off blog outreach will fix this",
    loopholes: [
      {
        title: "Rewriting cxsearch.com copy or publishing more blogs will not move shortlists",
        body: "Your homepage already says retained executive search and transformational leadership, and your site already hosts 914 blog posts. Even more telling, EMA Partners India has zero JSON LD schema on its homepage and still wins 9 of 18 prompts. Cleaning up duplicate pages and adding office structure removes technical friction, but AI engines do not trust a firm simply because its own website makes a claim.",
      },
      {
        title: "Emailing one or two HR blogs to get listed will not move shortlists either",
        body: "Independent buyer guides like HCMNext (updated November 2026) and Hire22 (November 2026) show up repeatedly in ChatGPT citations because they reinforce a much wider layer of third party evidence. AI answer engines cross check corroborated consensus across dozens of independent signals: association directories, industry rankings, business press, practice specific mentions, and local office verification across ChatGPT, Bing, Gemini, and Perplexity. A single blog mention without surrounding corroboration gets filtered out as noise.",
      },
    ],
  },
  winnable: {
    headline: "Why this is genuinely winnable for CxSearch Global Partners",
    body: "The shortlist data proves buyers are not only shown the Big 5. Mid sized networks and Indian peer boutiques won shortlist slots across every single lane: Stanton Chase (9 of 18), EMA Partners (9 of 18), Odgers (9 of 18), Gladwin (9 of 18), Boyden (6 of 18), ABC Consultants (6 of 18), Native (3 of 18), and 3P Consultants (3 of 18). CxSearch already earned a spot in Pharma and Healthcare in India, and two of your strongest commercial lanes (Data, Analytics and AI leadership in India, plus India to US cross border and North America sales leadership) are wide open for a credible specialist firm.",
  },
  calibration: {
    eyebrow: "Public vs internal boundary",
    headline: "Three inputs only your partners hold",
    intro:
      "Everything on this page comes purely from public AI queries, live site inspection, and external footprint research. To turn this diagnosis into a practical roadmap for CxSearch Global Partners, only your partners can supply three internal inputs:",
    inputs: [
      {
        title: "Priority revenue practices for the next 12 months",
        body: "Which two or three corridors matter most commercially right now (for example, India C suite retained search, Data and AI leadership, or India to US North America growth mandates) so effort focuses where mandate fees are highest.",
      },
      {
        title: "Confidentiality safe mandate proof",
        body: "Which anonymized search outcomes, partner domain credentials, and cross border placements can be referenced publicly in third party commentary without breaching client confidentiality.",
      },
      {
        title: "Target buyer geographies and partner spokespeople",
        body: "Which offices (Bengaluru, Mumbai, Pune, New Jersey) and which practice partners should anchor external authority so AI engines associate the right partners with the right buyer prompts.",
      },
    ],
    ctaHeadline: "Book a 10 minute calibration call",
    ctaBody:
      "If this teardown brings useful clarity and you would like to walk through what closing these gaps would look like for CxSearch Global Partners, you are welcome to book a 10 minute calibration conversation. No deck and no obligation.",
    ctaLabel: "Book a 10 minute calibration call",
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
