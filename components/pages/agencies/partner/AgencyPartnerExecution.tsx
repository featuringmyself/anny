import { brand } from "@/components/Home/brand";

const workstreams = [
  {
    title: "Third party authority and citation building",
    body: "We earn the corroboration AI models trust: directories, press, and citation surfaces that stick in answers.",
  },
  {
    title: "Technical entity and site fixes",
    body: "Schema, entity clarity, crawl hygiene, and page structure so models can match your clients to buyer intent.",
  },
  {
    title: "Weekly ChatGPT, Perplexity, and Bing tracking in DodoxHq",
    body: "Ongoing visibility monitoring your team can white label into client reporting without building an AEO desk.",
  },
] as const;

export default function AgencyPartnerExecution() {
  return (
    <section
      className="w-full overflow-hidden rounded-2xl"
      style={{ backgroundColor: brand.dark }}
      aria-labelledby="agency-execution-heading"
    >
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-20 lg:py-24">
        <div className="max-w-2xl">
          <p
            className="text-xs font-bold tracking-[0.1em] uppercase"
            style={{ color: brand.lime }}
          >
            What Dodox Executes Behind the Scenes
          </p>
          <h2
            id="agency-execution-heading"
            className="mt-3 text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-4xl"
          >
            Your agency owns the invoice. Dodox runs the workstream.
          </h2>
          <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-neutral-200/90 sm:text-lg">
            No AEO desk to staff. Dodox handles authority, technical fixes, and
            weekly tracking so your team can sell and report under your brand.
          </p>
        </div>

        <ol className="mt-10 grid gap-3 md:grid-cols-3">
          {workstreams.map((item, index) => (
            <li
              key={item.title}
              className="rounded-2xl bg-[#0c242b] p-5 ring-1 ring-white/10 sm:p-6"
            >
              <p
                className="text-sm font-bold tracking-tight"
                style={{ color: brand.lime }}
              >
                Workstream {index + 1}
              </p>
              <h3 className="mt-3 text-base font-bold tracking-tight text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-white/60">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
