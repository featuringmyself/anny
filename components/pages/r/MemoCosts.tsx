import type { ProspectReport } from "./types";

type MemoCostsProps = {
  report: ProspectReport;
};

export default function MemoCosts({ report }: MemoCostsProps) {
  const { costs } = report;

  return (
    <section
      aria-labelledby="costs-heading"
      className="border-y border-[#225864]/12 bg-[#F7F7F7]/70"
    >
      <div className="px-6 py-12 md:px-12 md:py-16">
        <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
          {costs.eyebrow}
        </p>
        <h2
          id="costs-heading"
          className="max-w-2xl text-2xl font-medium tracking-tight text-[#11333c] text-balance md:text-3xl"
        >
          {costs.headline}
        </h2>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {costs.cards.map((card, index) => (
            <article
              key={card.title}
              className="rounded-2xl border border-[#225864]/12 bg-white p-6 md:p-7"
            >
              <p className="font-mono text-[11px] tracking-wide text-[#225864]/45 uppercase">
                Cost {index + 1}
              </p>
              <h3 className="mt-2 text-lg font-medium tracking-tight text-[#11333c]">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5c6b73]">
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
