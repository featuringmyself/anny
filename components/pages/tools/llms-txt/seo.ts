import { absoluteUrl, breadcrumbJsonLd, webpageJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const LLMS_TXT_PATH = "/tools/llms-txt-generator";
export const LLMS_TXT_URL = absoluteUrl(LLMS_TXT_PATH);

export const LLMS_TXT_TITLE = "Free llms.txt Generator";
export const LLMS_TXT_DESCRIPTION =
  "Free llms.txt generator: reads your sitemap and key pages, then builds a spec-compliant llms.txt in seconds. Edit it, then download as .txt or .md. No signup.";

export const LLMS_TXT_DATE_PUBLISHED = "2026-12-28";
export const LLMS_TXT_DATE_MODIFIED = "2026-12-28";
export const LLMS_TXT_UPDATED_LABEL = "Updated 28 Dec 2026";

/** Above-the-fold definition, written to be quoted on its own. */
export const LLMS_TXT_DEFINITION =
  "llms.txt is a plain-text Markdown file at the root of a website (example.com/llms.txt) that gives AI agents and LLMs a short summary of the site and a curated list of links to its most useful pages.";

export const llmsTxtHowTo = {
  name: "How to generate an llms.txt file",
  description:
    "The llms.txt generator builds a first draft from your live site in under 30 seconds.",
  steps: [
    {
      name: "Enter your domain",
      text: "Paste a domain like example.com. The generator reads your homepage, robots.txt, and sitemap.xml.",
    },
    {
      name: "Review the draft",
      text: "The generator groups up to 30 key pages into sections with their titles and meta descriptions. Edit any line in the browser.",
    },
    {
      name: "Download and publish",
      text: "Download llms.txt (or llms.md) and upload it to your site root so it loads at yourdomain.com/llms.txt.",
    },
  ],
} as const;

export const llmsTxtFaqs = [
  {
    question: "What is llms.txt?",
    answer: LLMS_TXT_DEFINITION,
  },
  {
    question: "Is this llms.txt generator free?",
    answer:
      "Yes. The llms.txt generator is free, needs no account, and has no usage limit for normal use. Paste a domain, edit the draft, and download it.",
  },
  {
    question: "Where do I put the llms.txt file?",
    answer:
      "Upload llms.txt to the root of your domain so it loads at https://yourdomain.com/llms.txt with a text/plain or text/markdown content type. On Next.js, Astro, or other static hosts, the public folder maps to the root.",
  },
  {
    question: "What is the difference between llms.txt and llms-full.txt?",
    answer:
      "llms.txt is a short index: a summary plus links. llms-full.txt is an optional companion file that inlines the full text of those pages so an agent can read everything in one request. This generator builds llms.txt.",
  },
  {
    question: "Should I download llms.txt as .txt or .md?",
    answer:
      "Both downloads contain the same Markdown. The specification expects the file at /llms.txt, so publish the .txt version there. The .md download is convenient for editing in a Markdown editor or serving at /llms.md as well.",
  },
  {
    question: "Does llms.txt help my site show up in ChatGPT or Google AI Overviews?",
    answer:
      "Not on its own. Google has said it does not use llms.txt, and an Ahrefs study of 137,000 domains (June 2026) found 97% of llms.txt files received zero requests. The file is cheap and harmless, and coding agents and docs tools do read it, but crawl access and authority matter far more for AI citations.",
  },
  {
    question: "Does llms.txt replace robots.txt or sitemap.xml?",
    answer:
      "No. robots.txt controls which crawlers may fetch your site and sitemap.xml lists every indexable URL. llms.txt is a short, curated reading list for AI agents and works alongside both.",
  },
  {
    question: "How does the llms.txt generator choose which pages to include?",
    answer:
      "The generator reads your sitemap (or homepage links if there is no sitemap), skips tag, author, and translated duplicates, and favors shallow, high-value paths such as pricing, docs, product, and blog. It caps the file at 30 links and moves legal and account pages into an Optional section.",
  },
] as const;

/** Dated, tier-labelled evidence used in the "Does it help?" section. */
export const llmsTxtEvidence = [
  {
    tier: "Study",
    date: "Jun 2026",
    source: "Ahrefs, 137k domains",
    finding: "97% of published llms.txt files received zero requests in the study window.",
  },
  {
    tier: "Testimony",
    date: "2026",
    source: "Google Search (John Mueller)",
    finding: "Google does not use llms.txt for Search or AI Overviews. Mueller called it a “temporary crutch”.",
  },
  {
    tier: "Practitioner",
    date: "2026",
    source: "Lighthouse Agentic Browsing audit",
    finding: "Lighthouse checks for llms.txt as one signal that a site is usable by browsing and coding agents.",
  },
  {
    tier: "Experiment",
    date: "2026",
    source: "Multi-surface case study",
    finding: "ChatGPT lifted a scope list from one site’s llms.txt verbatim, but the identical block on the homepage was lifted too. The content mattered, not the file.",
  },
] as const;

function withoutContext<T extends { "@context": string }>(node: T) {
  const { "@context": _context, ...rest } = node;
  return rest;
}

export function llmsTxtJsonLd() {
  const webpage = withoutContext(
    webpageJsonLd({
      path: LLMS_TXT_PATH,
      title: LLMS_TXT_TITLE,
      description: LLMS_TXT_DESCRIPTION,
      datePublished: LLMS_TXT_DATE_PUBLISHED,
      dateModified: LLMS_TXT_DATE_MODIFIED,
    }),
  );
  const breadcrumb = withoutContext(
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Tools", path: "/tools" },
      { name: "llms.txt generator", path: LLMS_TXT_PATH },
    ]),
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...webpage,
        mainEntity: { "@id": `${LLMS_TXT_URL}#webapp` },
      },
      {
        "@type": "WebApplication",
        "@id": `${LLMS_TXT_URL}#webapp`,
        name: LLMS_TXT_TITLE,
        description: LLMS_TXT_DESCRIPTION,
        url: LLMS_TXT_URL,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        isAccessibleForFree: true,
        featureList: [
          "Reads sitemap.xml, sitemap indexes, and robots.txt Sitemap lines",
          "Groups key pages into llms.txt sections with titles and descriptions",
          "Editable output in the browser",
          "Download as llms.txt or llms.md",
        ],
        provider: { "@id": `${SITE_URL}#organization` },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      breadcrumb,
    ],
  };
}
