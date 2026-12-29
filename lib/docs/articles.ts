import type { DocArticle, DocSection } from "@/lib/docs/types";

export const DOC_UPDATED_AT = "Dec 30, 2026";

export const docSections: DocSection[] = [
  { id: "get-started", title: "Get started" },
  { id: "tracking", title: "Tracking" },
  { id: "workspace", title: "Workspace" },
  { id: "concepts", title: "Concepts" },
];

export const docArticles: DocArticle[] = [
  {
    slug: "quickstart",
    title: "Quickstart",
    dek: "Create an account, set up one brand, and open your first ChatGPT and AI Overview results.",
    section: "get-started",
    updatedAt: DOC_UPDATED_AT,
    body: [
      {
        type: "p",
        text: "Dodox shows whether ChatGPT and Google AI Overview mention your brand, which pages they cite, and how those answers compare with competitors. You do not install a plugin or change your website to start.",
      },
      { type: "h2", text: "1. Create an account" },
      {
        type: "p",
        text: "Go to app.dodoxhq.com/register. Enter a work email, then choose a password. The form asks for at least 6 characters; the account is created only when the password has at least 8 characters, including a letter and a number. You can also use Sign up with Google with a work Google account. Personal email providers are rejected. AI Monitoring is free for the first month, and no credit card is required.",
      },
      {
        type: "image",
        src: "/docs/app-register.webp",
        alt: "Dodox register screen asking for a work email",
        caption: "Register at app.dodoxhq.com. The first step asks for a work email, or Sign up with Google.",
        width: 1440,
        height: 960,
      },
      { type: "h2", text: "2. Add your brand" },
      {
        type: "p",
        text: "Onboarding asks for your website first. Dodox uses that domain as the brand it looks for in answers and as the domain it treats as owned when a model cites a page.",
      },
      {
        type: "ol",
        items: [
          "Enter the website. If you signed in with a work email, Dodox can prefill that domain.",
          "On About, confirm the brand description. Dodox tries to fill it from the site. The description is optional.",
          "Choose the country and language for buyer prompts.",
          "Wait on Analyze while Dodox finds competitors and writes prompts. The screen estimates 30–90 seconds.",
          "On Review, accept or dismiss suggestions, then choose Open workspace. That starts the first ChatGPT capture.",
        ],
      },
      { type: "h2", text: "3. Read the first results" },
      {
        type: "p",
        text: "The first capture can take a few minutes. Overview shows the run status while answers are collected and scored. When results land:",
      },
      {
        type: "ol",
        items: [
          "Open Overview for visibility, sentiment, position, and the competitor ranking.",
          "Open Mentions to read each captured answer.",
          "Open Sources to see which URLs the models cited.",
        ],
      },
      {
        type: "image",
        src: "/docs/app-overview.webp",
        alt: "Dodox Overview with visibility, competitor rankings, and cited sources",
        caption: "Overview after tracking has results: visibility, competitor rank, cited domains, and source mix.",
        width: 2400,
        height: 1309,
      },
      {
        type: "callout",
        title: "What is live today",
        text: "The workspace captures ChatGPT and Google AI Overview. Claude and Gemini appear on the Models page as coming soon. Billing shows the prompt quota and seat count for your workspace.",
      },
    ],
  },
  {
    slug: "account-and-onboarding",
    title: "Account and onboarding",
    dek: "Work-email sign-in, password reset, and the five onboarding steps that create a workspace.",
    section: "get-started",
    updatedAt: DOC_UPDATED_AT,
    body: [
      {
        type: "p",
        text: "The product app lives at app.dodoxhq.com. Marketing links for register and login send you there. A signed-in user without a workspace is sent through onboarding before Overview.",
      },
      { type: "h2", text: "Sign in" },
      {
        type: "ul",
        items: [
          "Register or log in with a work email. After the email step, login asks for the password. Forgot password? is on that password step.",
          "Login offers Continue with Google. Register offers Sign up with Google. Both expect a work account. Personal email providers are blocked.",
          "A new password must be at least 8 characters and include a letter and a number.",
        ],
      },
      {
        type: "image",
        src: "/docs/app-login.webp",
        alt: "Dodox sign-in screen asking for a work email",
        caption: "Sign in at app.dodoxhq.com/login. Personal providers such as Gmail and Yahoo are not allowed.",
        width: 1440,
        height: 960,
      },
      {
        type: "image",
        src: "/docs/app-reset-password.webp",
        alt: "Dodox reset password screen asking for a work email",
        caption: "Reset your password from the login password step. The app emails a reset link if an account exists.",
        width: 1440,
        height: 960,
      },
      { type: "h2", text: "Onboarding steps" },
      {
        type: "ol",
        items: [
          "Brand. Enter the website you want to track. If you signed in with a work email, Dodox can prefill the domain from that address.",
          "About. Confirm or edit the brand description. Dodox tries to fill it from the site. The description is optional, and Continue moves on.",
          "Region. Choose the country and language used for buyer prompts. You can change these later in Settings.",
          "Analyze. Dodox finds peer competitors, writes discovery prompts, and creates the workspace. The screen estimates 30–90 seconds.",
          "Review. Use the Competitors and Prompts tabs to accept or dismiss suggestions, then choose Open workspace. That opens the app and starts the first ChatGPT capture.",
        ],
      },
      {
        type: "callout",
        title: "One brand first",
        text: "Onboarding tracks the brand you just added. You can add competitors on the review step or later on Brands. Additional projects are created from Projects.",
      },
    ],
  },
  {
    slug: "plans-and-limits",
    title: "Plans and limits",
    dek: "What AI Monitoring, the SEO & GEO Agent, and managed services include, and where usage is shown.",
    section: "get-started",
    updatedAt: DOC_UPDATED_AT,
    body: [
      {
        type: "p",
        text: "Self-serve tracking starts on AI Monitoring. The SEO & GEO Agent includes Monitoring and adds the agent that ships SEO and GEO work. Managed services are a separate retainer.",
      },
      { type: "h2", text: "Published plans" },
      {
        type: "ul",
        items: [
          "AI Monitoring is free for the first month, then $19/mo. No credit card is required to start. It covers brand mention tracking, citation and source monitoring, sentiment signals, visibility alerts, a shared team dashboard, and weekly digests.",
          "SEO & GEO Agent is $150/mo and includes everything in AI Monitoring, plus the content agent, prompt and citation optimization, competitor share of voice, weekly action plans, and priority support.",
          "Managed services start at $250/mo for strategy, audits, and execution run by the Dodox team.",
        ],
      },
      { type: "h2", text: "Workspace usage" },
      {
        type: "p",
        text: "Open Billing in the app to see the current plan, status, prompt usage against the quota, seat count, and runs this period. A new workspace starts on AI Monitoring. The default prompt quota is 50 and the default seat count is 3. Your Billing page is the number that applies to your workspace if those defaults were changed.",
      },
      {
        type: "p",
        text: "Upgrade from Billing, which links to the public pricing page. Agency multi-client pricing is handled with sales, not the self-serve cards.",
      },
      {
        type: "callout",
        title: "Stay inside the quota",
        text: "Each tracked prompt counts toward the quota on Billing. Pause or remove prompts you no longer need before you add a new market or persona set.",
      },
    ],
  },
  {
    slug: "prompts",
    title: "Prompts",
    dek: "The buyer questions Dodox sends to each enabled engine, and how to add, tag, pause, and run them.",
    section: "tracking",
    updatedAt: DOC_UPDATED_AT,
    body: [
      {
        type: "p",
        text: "A prompt is one question Dodox asks an answer engine. Visibility, mentions, and sources are all measured against the prompts in the workspace.",
      },
      { type: "h2", text: "Build a useful set" },
      {
        type: "p",
        text: "Write the questions a buyer would type, with the situation included. Short keywords produce thinner answers and weaker comparisons.",
      },
      {
        type: "ul",
        items: [
          "Useful: \"What is the best project management tool for a remote marketing team?\"",
          "Thin: \"project management software\"",
          "Useful: \"Is [your brand] worth it compared with [competitor] for agencies?\"",
          "Cover consideration, comparison, and purchase questions, not only \"best of\" lists.",
        ],
      },
      { type: "h2", text: "Manage prompts" },
      {
        type: "p",
        text: "On Prompts you can add a prompt, edit it, assign tags and topics, pause it, or run tracking. Onboarding suggestions can still be accepted or dismissed from this page. Each prompt shows the latest run status for the engines you have enabled.",
      },
      {
        type: "ol",
        items: [
          "Add prompts until the set covers the questions sales hears most often.",
          "Tag prompts so Overview and later reviews can be filtered by theme.",
          "Pause a prompt to stop new runs without deleting its history.",
          "Run tracking when you need a fresh capture before the next scheduled run.",
        ],
      },
      {
        type: "callout",
        title: "Refresh the library",
        text: "Review the set when the offer, competitors, or buyer language changes. Retire prompts that never produce a useful answer, and add questions from recent sales calls.",
      },
    ],
  },
  {
    slug: "models",
    title: "Models and schedules",
    dek: "Which engines Dodox captures today, and how to set daily, weekly, monthly, or custom runs.",
    section: "tracking",
    updatedAt: DOC_UPDATED_AT,
    body: [
      {
        type: "p",
        text: "Each engine is tracked on its own. A brand that appears in ChatGPT can be absent from Google AI Overview, so Overview can filter to one engine or show both.",
      },
      { type: "h2", text: "Engines" },
      {
        type: "ul",
        items: [
          "ChatGPT is live. Dodox captures the answer to each tracked prompt.",
          "AI Overview is live. Dodox captures the Google Search AI Overview for the prompt in the workspace market.",
          "Claude and Gemini are listed on Models as coming soon. They cannot be scheduled yet.",
        ],
      },
      { type: "h2", text: "Schedules" },
      {
        type: "p",
        text: "On Models, enable a live engine and choose how often it runs: Daily, Weekly, Monthly, or Custom. Weekly asks for a day of the week. Custom asks for one or more weekdays. Monthly asks for a day of the month. You can also start a run from Prompts with Run now when you need results sooner.",
      },
      {
        type: "callout",
        title: "When a capture fails",
        text: "A run can fail if the engine page does not load, a consent or captcha screen appears, or Google does not show an AI Overview for that query. Overview shows the failure and offers a retry. An absent AI Overview is a real result for that prompt, not a missing brand mention.",
      },
    ],
  },
  {
    slug: "overview",
    title: "Overview",
    dek: "Visibility, sentiment, position, competitor rank, and the status of the latest tracking run.",
    section: "tracking",
    updatedAt: DOC_UPDATED_AT,
    body: [
      {
        type: "p",
        text: "Overview is the workspace home after onboarding. It summarizes how the brand is doing across tracked prompts and shows whether a capture is still running.",
      },
      { type: "h2", text: "What you see" },
      {
        type: "ul",
        items: [
          "Visibility: how often the brand is named in captured answers.",
          "Sentiment: how those answers frame the brand.",
          "Position: where the brand appears when several names are listed.",
          "Competitor ranking across the same prompt set.",
          "Cited domains and source mix from the latest results.",
        ],
      },
      { type: "h2", text: "Filters and first run" },
      {
        type: "p",
        text: "Switch the time grain between Daily, Weekly, and Monthly. When more than one engine is enabled, filter Overview to ChatGPT, AI Overview, or All models. On the first run, Overview walks through setup until answers are captured and scored. If capture fails, retry from the tracking banner.",
      },
      {
        type: "p",
        text: "Use Mentions when you need the answer text, and Sources when you need the URLs behind those answers.",
      },
      {
        type: "image",
        src: "/docs/app-overview.webp",
        alt: "Dodox Overview showing visibility score, rankings, and sources",
        caption: "Overview is the workspace home. The sidebar lists Mentions, Prompts, Sources, Search Console, and Models.",
        width: 2400,
        height: 1309,
      },
    ],
  },
  {
    slug: "mentions",
    title: "Mentions",
    dek: "The feed of captured answers, with brand, engine, date, position, and sentiment.",
    section: "tracking",
    updatedAt: DOC_UPDATED_AT,
    body: [
      {
        type: "p",
        text: "A mention is a captured answer that names your brand or one of its aliases. Mentions is the raw feed behind the Overview scores.",
      },
      { type: "h2", text: "Read the feed" },
      {
        type: "p",
        text: "Each row is one answer. Filter by brand mentioned, model, and capture date: All time, Last 7 days, or Last 30 days. With mentions keeps answers that name a tracked brand. The row shows the prompt, the engine, an excerpt, the brand's position when the answer ranks names, and a sentiment score.",
      },
      {
        type: "ul",
        items: [
          "Position is the order the brand appears when the answer lists options. A lower number is earlier in the answer.",
          "Sentiment is a numeric score on the captured answer. Use it with the excerpt, not as a substitute for reading the answer.",
          "Answers that do not name the brand still matter. They are the gaps Overview counts against visibility.",
        ],
      },
      { type: "h2", text: "Export" },
      {
        type: "p",
        text: "Export in the header downloads Mentions as a CSV. The file includes captured answers for the workspace, up to 2,000 rows. It does not apply the brand, model, date, or With mentions filters on the page.",
      },
    ],
  },
  {
    slug: "sources",
    title: "Sources",
    dek: "Cited domains and URLs, including pages that cite a competitor and not you.",
    section: "tracking",
    updatedAt: DOC_UPDATED_AT,
    body: [
      {
        type: "p",
        text: "Sources lists the pages answer engines cited while responding to your prompts. Most citations are third-party pages, not the homepage.",
      },
      { type: "h2", text: "Views and gaps" },
      {
        type: "p",
        text: "Switch between domains and URLs. Filter by type, model, and date. Turn on Gap analysis to focus on sources that show up for competitors while your brand or domain is missing.",
      },
      {
        type: "ul",
        items: [
          "Owned sources are pages on your brand domain. Settings uses that domain for owned-source detection.",
          "Competitor sources are pages tied to a competitor brand in the workspace.",
          "Other cited domains are editorial, review, community, documentation, and similar pages the model used.",
        ],
      },
      { type: "h2", text: "What to do with a gap" },
      {
        type: "ol",
        items: [
          "Open Sources and turn on Gap analysis.",
          "Look for domains that appear on more than one prompt or engine.",
          "Use Export in the header if you need a CSV. That download is the domains list with Gap analysis off, so copy gap rows from the page when you only need those.",
        ],
      },
      {
        type: "callout",
        title: "Owned pages still count",
        text: "If competitor product or comparison pages are cited and yours are not, check that those pages are crawlable and state the facts a model can quote.",
      },
      {
        type: "image",
        src: "/docs/app-overview.webp",
        alt: "Cited domains and source mix on the Dodox Overview",
        caption: "Overview already lists cited domains and the source mix. Sources is the full list, with a domains or URLs view and Gap analysis.",
        width: 2400,
        height: 1309,
      },
    ],
  },
  {
    slug: "actions",
    title: "Actions",
    dek: "Owned, earned, and impact items generated from visibility gaps, with todo, skipped, and done.",
    section: "tracking",
    updatedAt: DOC_UPDATED_AT,
    body: [
      {
        type: "p",
        text: "Actions turn tracking gaps into a work list. The app keeps three lists: owned work on your site, earned work on other sites, and impact across both.",
      },
      { type: "h2", text: "Where they live" },
      {
        type: "ul",
        items: [
          "Owned: /actions/owned",
          "Earned: /actions/earned",
          "Impact: /actions/impact",
        ],
      },
      {
        type: "p",
        text: "These routes are available in the app. The sidebar may hide the Actions group while that navigation is being finished, so open the paths directly if you do not see them.",
      },
      { type: "h2", text: "Work an item" },
      {
        type: "ol",
        items: [
          "Generate actions after you have captured answers.",
          "Open an item and do the page, outreach, or citation work it describes.",
          "Mark it todo, skipped, or done so the list stays current.",
        ],
      },
    ],
  },
  {
    slug: "brands",
    title: "Brands and competitors",
    dek: "Your brand, aliases, owned domain, and the competitor brands used for ranking.",
    section: "workspace",
    updatedAt: DOC_UPDATED_AT,
    body: [
      {
        type: "p",
        text: "A workspace has one own brand and any number of competitor brands. Mentions scoring looks for the own brand name and aliases. Owned-source detection uses the own brand domain.",
      },
      { type: "h2", text: "Your brand" },
      {
        type: "p",
        text: "Brands lists your brand and competitors, and you can edit a listed brand there. Settings is the own-brand form for the name buyers use, the marketing domain, comma-separated aliases, an optional logo URL, and a short description.",
      },
      {
        type: "ul",
        items: [
          "Use the public site domain, not an app subdomain, unless that host is how buyers know you.",
          "Add legal names, product names, and former names as aliases.",
          "Avoid aliases that are ordinary words unless they include a qualifier, or unrelated answers will match.",
        ],
      },
      { type: "h2", text: "Competitors" },
      {
        type: "p",
        text: "Add competitor brands on Brands, or during onboarding review. Include the peers that appear in the same answers. Overview ranks your brand against those competitors on the shared prompt set.",
      },
      {
        type: "callout",
        title: "Start small",
        text: "Three to eight competitors is enough for a first ranking. Add more after the prompt set is stable.",
      },
    ],
  },
  {
    slug: "tags",
    title: "Tags and topics",
    dek: "Group prompts by theme so a prompt library stays readable as it grows.",
    section: "workspace",
    updatedAt: DOC_UPDATED_AT,
    body: [
      {
        type: "p",
        text: "Tags and topics label prompts. Use them for journey stage, product line, persona, or market so a 50-prompt workspace does not become one flat list.",
      },
      {
        type: "ol",
        items: [
          "Create tags and topics on Tags & topics.",
          "Assign them when you add or edit a prompt.",
          "Keep names short and stable, such as Consideration, Comparison, or Pricing.",
        ],
      },
      {
        type: "p",
        text: "Tags do not change how an engine is queried. They only organize the library and the reviews you run against it.",
      },
    ],
  },
  {
    slug: "members",
    title: "Members and roles",
    dek: "Invite teammates and control who can change billing, tracking, and read-only access.",
    section: "workspace",
    updatedAt: DOC_UPDATED_AT,
    body: [
      {
        type: "p",
        text: "Members belong to a workspace. The seat count for that workspace is shown on Billing. Invite people from Members.",
      },
      { type: "h2", text: "Roles" },
      {
        type: "ul",
        items: [
          "Owner: full control, including billing and deleting the workspace.",
          "Admin: manage members, settings, and tracking.",
          "Member: edit prompts, brands, and runs.",
          "Viewer: read the workspace without making changes.",
        ],
      },
      { type: "h2", text: "Invites" },
      {
        type: "p",
        text: "Enter an email and choose a role. Only an owner can create or change alert rules. Give agency partners Viewer or Member access on a client workspace, and keep Owner on the account that pays for it.",
      },
    ],
  },
  {
    slug: "alerts",
    title: "Alerts",
    dek: "Email or webhook rules for a visibility drop, a competitor surge, or a new citation.",
    section: "workspace",
    updatedAt: DOC_UPDATED_AT,
    body: [
      {
        type: "p",
        text: "Alerts notify the workspace when tracking moves. An owner creates, edits, and deletes rules on Alerts. Other members can view the rules.",
      },
      { type: "h2", text: "What the form shows" },
      {
        type: "p",
        text: "The create form lists four types: Mention spike, Sentiment drop, New competitor, and Rank change. Channels are Email, Webhook, and Slack. Each rule also has a threshold and an enabled switch.",
      },
      { type: "h2", text: "What the product accepts" },
      {
        type: "p",
        text: "A new rule saves only for Visibility drop, Competitor surge, or New citation, delivered by email or a webhook URL. Those three types are the ones the workspace can fire. Slack is not a saved channel.",
      },
      {
        type: "ul",
        items: [
          "Visibility drop: fire when visibility falls past the threshold you set.",
          "Competitor surge: fire when a competitor gains ground past the threshold.",
          "New citation: fire when a new cited source appears.",
        ],
      },
      {
        type: "callout",
        title: "If a new rule does not save",
        text: "The types and the Slack channel on the form are rejected when you save, so a rule created from the current form does not save. A rule that is already saved can be disabled during a known migration or campaign if you do not want the noise.",
      },
    ],
  },
  {
    slug: "search-console",
    title: "Search Console",
    dek: "Connect Google Search Console to compare search performance with AI visibility.",
    section: "workspace",
    updatedAt: DOC_UPDATED_AT,
    body: [
      {
        type: "p",
        text: "Search Console connects a Google property to the workspace. Use it beside Mentions and Sources when you want classic search data next to AI answers.",
      },
      { type: "h2", text: "Connect" },
      {
        type: "p",
        text: "Open Search Console and connect the Google account that can read the property. Owners and admins can manage the connection. After it connects, choose the site.",
      },
      { type: "h2", text: "What the page shows" },
      {
        type: "ul",
        items: [
          "Performance for the connected property.",
          "Search appearances.",
          "Index and crawl status, including sitemaps.",
          "An AEO bridge that lines Search Console queries up with AI visibility work.",
        ],
      },
      {
        type: "p",
        text: "Performance, Appearances, and AEO bridge can export a CSV. Index and crawl lists sitemaps and does not export. Disconnect from the connection bar if the workspace should stop reading that property.",
      },
    ],
  },
  {
    slug: "settings-and-projects",
    title: "Settings and projects",
    dek: "Workspace name, market, language, own-brand fields, and switching between projects.",
    section: "workspace",
    updatedAt: DOC_UPDATED_AT,
    body: [
      {
        type: "p",
        text: "Settings holds the workspace and the own brand. Projects lists the organizations you belong to and switches the active workspace.",
      },
      { type: "h2", text: "Workspace" },
      {
        type: "ul",
        items: [
          "Name and description.",
          "Default market and default language, used for buyer prompts.",
        ],
      },
      { type: "h2", text: "Own brand" },
      {
        type: "p",
        text: "Name, domain, aliases, logo URL, and description. The domain is used for favicons and owned-source detection. Aliases are the alternate names matched in AI answers. Competitor brands stay on Brands.",
      },
      { type: "h2", text: "Delete a workspace" },
      {
        type: "p",
        text: "An owner can delete the workspace from Settings. Deletion is blocked when it is your only membership, so you are not left without a workspace.",
      },
      { type: "h2", text: "Projects" },
      {
        type: "p",
        text: "Use Projects to open a workspace you belong to, or choose New workspace to create an organization with your own brand. Each project keeps its own brands, prompts, and billing usage.",
      },
    ],
  },
  {
    slug: "billing-and-exports",
    title: "Billing and exports",
    dek: "Plan, prompt quota, seats, runs, and the CSV exports available in the app.",
    section: "workspace",
    updatedAt: DOC_UPDATED_AT,
    body: [
      {
        type: "p",
        text: "Billing shows the plan name, status, renewal date when one exists, prompts used against the quota, seats, and runs this period.",
      },
      { type: "h2", text: "Change plan" },
      {
        type: "p",
        text: "Use the pricing link on Billing to compare AI Monitoring and the SEO & GEO Agent. Published prices are on dodoxhq.com/pricing.",
      },
      { type: "h2", text: "CSV exports" },
      {
        type: "ul",
        items: [
          "Mentions: Export in the header downloads captured answers, up to 2,000 rows. Page filters are not applied.",
          "Sources: Export in the header downloads the domains list with Gap analysis off.",
          "Search Console: Performance, Appearances, and AEO bridge, after a property is connected.",
        ],
      },
      {
        type: "p",
        text: "These CSV files are built in the browser. Search Console exports follow the section you export from.",
      },
    ],
  },
  {
    slug: "how-visibility-works",
    title: "How visibility works",
    dek: "Mentions, aliases, citations, position, sentiment, and how to read a Visibility Score.",
    section: "concepts",
    updatedAt: DOC_UPDATED_AT,
    body: [
      {
        type: "p",
        text: "Dodox measures answer engines, not classic search rank. A page can rank on Google and still be absent from ChatGPT or AI Overview, and the reverse also happens.",
      },
      { type: "h2", text: "Mention" },
      {
        type: "p",
        text: "A mention is a captured answer that names the own brand or an alias. Overview labels the share of tracked answers that contain that mention as Visibility Score. Answers where the engine did not name you count against the score.",
      },
      { type: "h2", text: "Citation" },
      {
        type: "p",
        text: "A citation is a URL the engine used or listed as a source. A brand can be mentioned without its own site being cited, and a site can be cited without the brand being recommended. Read Mentions and Sources together.",
      },
      { type: "h2", text: "Position and sentiment" },
      {
        type: "p",
        text: "Position records where the brand appears when an answer lists options. Sentiment records how the answer frames the brand. A high mention rate with weak sentiment is still a problem to fix on the pages and reviews models cite.",
      },
      { type: "h2", text: "Visibility Score" },
      {
        type: "ul",
        items: [
          "80–100%: Excellent. The brand dominates the tracked answers.",
          "60–79%: Good. Strong presence, with room to improve.",
          "40–59%: Fair. The brand appears regularly, not prominently.",
          "20–39%: Poor. Limited AI visibility.",
          "0–19%: Critical. The brand rarely appears.",
        ],
      },
      {
        type: "callout",
        title: "Compare engines separately",
        text: "ChatGPT and AI Overview can disagree on the same prompt. Treat a gap on one engine as its own problem.",
      },
      {
        type: "image",
        src: "/docs/app-overview.webp",
        alt: "Visibility Score and competitor ranking on Dodox Overview",
        caption: "Overview shows the Visibility Score beside sentiment, position, and the competitor ranking.",
        width: 2400,
        height: 1309,
      },
    ],
  },
];

const articlesBySlug = new Map(docArticles.map((article) => [article.slug, article]));

export function getDocArticle(slug: string) {
  return articlesBySlug.get(slug);
}

export function getDocSlugs() {
  return docArticles.map((article) => article.slug);
}

export function getAdjacentDocs(slug: string) {
  const index = docArticles.findIndex((article) => article.slug === slug);
  if (index < 0) {
    return { previous: undefined, next: undefined };
  }

  return {
    previous: index > 0 ? docArticles[index - 1] : undefined,
    next: index < docArticles.length - 1 ? docArticles[index + 1] : undefined,
  };
}

export function articlesInSection(section: DocSection["id"]) {
  return docArticles.filter((article) => article.section === section);
}

/** Old single-page docs used hash links. Map those fragments to the new articles. */
export const legacyDocHashes: Record<string, string> = {
  quickstart: "quickstart",
  "connect-brand": "brands",
  "first-prompts": "prompts",
  models: "models",
  mentions: "mentions",
  sources: "sources",
  teams: "members",
  alerts: "alerts",
  exports: "billing-and-exports",
};
