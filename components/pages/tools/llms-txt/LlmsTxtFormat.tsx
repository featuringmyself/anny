const EXAMPLE = `# Acme Analytics

> Acme Analytics is product analytics for B2B SaaS teams. 4,000+ companies use it to track activation and retention without SQL.

Acme is SOC 2 Type II certified and integrates with Segment, HubSpot, and Snowflake.

## Main pages

- [Pricing](https://acme.com/pricing): Free, Team, and Enterprise plans compared
- [Features](https://acme.com/features): Funnels, cohorts, and retention reports

## Docs

- [Quickstart](https://acme.com/docs/quickstart): Install the SDK and send a first event
- [API reference](https://acme.com/docs/api): REST endpoints and authentication

## Optional

- [Privacy policy](https://acme.com/privacy): How Acme handles customer data
`;

const parts = [
  {
    label: "# Name",
    required: true,
    body: "One H1 with the site or product name. It is the only required element in the llms.txt specification.",
  },
  {
    label: "> Summary",
    required: false,
    body: "A blockquote with a one- or two-sentence summary. Agents read it first, so state what you do, for whom, and one proof point.",
  },
  {
    label: "Details",
    required: false,
    body: "Optional plain paragraphs with context that helps an agent interpret the links, such as certifications or key integrations.",
  },
  {
    label: "## Sections",
    required: false,
    body: "H2 headings that group Markdown links. Each link can end with a colon and a short note about what the page covers.",
  },
  {
    label: "## Optional",
    required: false,
    body: "A section that agents may skip when context is short. Put legal, careers, and other secondary pages here.",
  },
] as const;

const comparison = [
  {
    file: "llms.txt",
    purpose: "Curated reading list for AI agents",
    format: "Markdown",
    readBy: "Coding agents, docs tools, some AI assistants",
  },
  {
    file: "llms-full.txt",
    purpose: "Full text of key pages in one file",
    format: "Markdown",
    readBy: "Agents that want everything in one request",
  },
  {
    file: "robots.txt",
    purpose: "Crawl permissions per bot",
    format: "Plain-text directives",
    readBy: "Googlebot, GPTBot, ClaudeBot, PerplexityBot, and others",
  },
  {
    file: "sitemap.xml",
    purpose: "Every indexable URL with dates",
    format: "XML",
    readBy: "Search engines and most crawlers",
  },
] as const;

export function LlmsTxtFormat() {
  return (
    <section
      className="border-b border-zinc-200 bg-[#f6f7f4] px-6 py-16 md:px-10 md:py-24"
      aria-labelledby="llms-format-heading"
    >
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-medium text-[#2462ff]">Format reference</p>
        <h2
          id="llms-format-heading"
          className="mt-2 max-w-2xl text-3xl font-medium tracking-tight text-zinc-900 md:text-4xl"
        >
          What goes in an llms.txt file
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-500 text-balance sm:text-lg">
          An llms.txt file follows the llmstxt.org specification: a Markdown
          file with a required H1 name, an optional blockquote summary, and H2
          sections of links. The llms.txt generator above outputs this exact
          structure.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <figure className="overflow-hidden rounded-md border border-zinc-800 bg-[#0c0c0e]">
            <figcaption className="border-b border-white/10 px-4 py-2.5 font-mono text-[11px] text-zinc-400">
              Example llms.txt
            </figcaption>
            <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed whitespace-pre-wrap text-zinc-300">
              {EXAMPLE}
            </pre>
          </figure>

          <dl className="divide-y divide-zinc-200 border-y border-zinc-200">
            {parts.map((part) => (
              <div key={part.label} className="py-4">
                <dt className="flex items-center gap-2">
                  <code className="font-mono text-sm text-zinc-900">
                    {part.label}
                  </code>
                  <span
                    className={`text-[11px] font-medium tracking-wide uppercase ${
                      part.required ? "text-[#2462ff]" : "text-zinc-400"
                    }`}
                  >
                    {part.required ? "Required" : "Optional"}
                  </span>
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-zinc-500">
                  {part.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <h3 className="mt-16 text-xl font-medium tracking-tight text-zinc-900">
          llms.txt vs llms-full.txt vs robots.txt vs sitemap.xml
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-500">
          llms.txt does not replace robots.txt or sitemap.xml. Each file does a
          different job, and most sites need robots.txt and sitemap.xml before
          llms.txt.
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-xl border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-300 text-xs tracking-wide text-zinc-400 uppercase">
                <th scope="col" className="py-3 pr-4 font-medium">File</th>
                <th scope="col" className="py-3 pr-4 font-medium">Purpose</th>
                <th scope="col" className="py-3 pr-4 font-medium">Format</th>
                <th scope="col" className="py-3 font-medium">Read by</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {comparison.map((row) => (
                <tr key={row.file}>
                  <th scope="row" className="py-3 pr-4 font-mono text-sm font-normal text-zinc-900">
                    {row.file}
                  </th>
                  <td className="py-3 pr-4 text-zinc-600">{row.purpose}</td>
                  <td className="py-3 pr-4 text-zinc-500">{row.format}</td>
                  <td className="py-3 text-zinc-500">{row.readBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
