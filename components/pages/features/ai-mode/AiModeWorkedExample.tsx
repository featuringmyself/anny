import { ExampleBadge, SectionEyebrow, SectionIntro } from "./shared";

const examples = [
  {
    vertical: "B2B software",
    query: "best CRM for growing B2B teams",
    brand: "Attio",
    aiMode: "Named, position 1",
    overview: "Missing",
    citedPages: "attio.com/customers, g2.com/categories/crm",
    gap: "AI Mode names Attio first. The Overview shortlist is HubSpot and Salesforce only.",
  },
  {
    vertical: "Real estate",
    query: "best sales mandate partner for Bengaluru developers",
    brand: "Northline",
    aiMode: "Missing",
    overview: "Named, position 1",
    citedPages: "housing.com, northline.example/mandates",
    gap: "The Overview includes Northline. AI Mode recommends UrbanNest and Plotwise instead.",
  },
] as const;

const fields = [
  { key: "query", label: "Query" },
  { key: "brand", label: "Brand" },
  { key: "aiMode", label: "Named in AI Mode" },
  { key: "overview", label: "Named in AI Overview" },
  { key: "citedPages", label: "Cited pages" },
  { key: "gap", label: "Gap" },
] as const;

export default function AiModeWorkedExample() {
  return (
    <section
      className="border-b border-border px-6 py-14 md:px-12 md:py-20"
      aria-labelledby="ai-mode-example-heading"
    >
      <SectionIntro
        eyebrow={<SectionEyebrow>Worked example</SectionEyebrow>}
        title="One tracked query, two Google answers"
        titleId="ai-mode-example-heading"
        description="Each row is a labelled example of the breakdown Dodox stores for a tracked query: brand, presence on each surface, cited pages, and the gap."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {examples.map((example) => (
          <article
            key={example.query}
            className="overflow-hidden border border-border bg-white"
          >
            <div className="flex flex-wrap items-center gap-3 border-b px-5 py-4">
              <ExampleBadge>{example.vertical} example</ExampleBadge>
              <p className="text-sm font-medium">{example.brand}</p>
            </div>
            <dl>
              {fields.map((field) => (
                <div
                  key={field.key}
                  className="grid gap-1 border-b px-5 py-4 last:border-b-0 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:gap-4"
                >
                  <dt className="text-sm text-zinc-400">{field.label}</dt>
                  <dd className="text-sm leading-relaxed text-zinc-800">
                    {example[field.key]}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
