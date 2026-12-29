import { brand } from "@/components/Home/brand";

const rows = [
  {
    step: "Agency pays Dodox wholesale",
    india: "₹40,000/mo",
    international: "$500/mo",
  },
  {
    step: "Agency bills the client",
    india: "₹85,000 to ₹1.5L/mo",
    international: "$1,500 to $3,000/mo",
  },
  {
    step: "Agency gross margin",
    india: "50% to 70%",
    international: "Zero extra headcount",
    featured: true,
  },
] as const;

const cards = [
  {
    value: "₹40k/mo",
    unit: "$500/mo",
    label: "What you pay Dodox",
    body: "Wholesale execution and DodoxHq monitoring for one client seat.",
  },
  {
    value: "₹85k to ₹1.5L",
    unit: "$1,500 to $3,000",
    label: "What you bill the client",
    body: "Your rate card. Dodox never appears on the client invoice.",
  },
  {
    value: "50% to 70%",
    unit: "gross margin",
    label: "What stays with the agency",
    body: "You sell and own the relationship. Dodox runs the AEO workstream.",
  },
] as const;

export default function AgencyPartnerEconomics() {
  return (
    <section
      id="economics"
      className="w-full rounded-2xl bg-white py-10 sm:py-16 md:py-20"
      aria-labelledby="agency-economics-heading"
    >
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p
          className="text-xs font-bold tracking-[0.08em] uppercase"
          style={{ color: brand.tertiary }}
        >
          The Agency Economics
        </p>
        <h2
          id="agency-economics-heading"
          className="mt-2 text-[1.5rem] leading-tight font-bold tracking-tight sm:text-3xl md:text-[2.25rem]"
          style={{ color: brand.tertiary }}
        >
          One client retainer. Clear math. The spread is yours.
        </h2>
        <p
          className="mx-auto mt-3 max-w-lg text-sm font-medium leading-relaxed sm:mt-4 sm:text-lg"
          style={{ color: brand.body }}
        >
          Your team sells. Dodox executes. Margin stays with the agency, with
          zero extra headcount.
        </p>
      </div>

      <div className="mx-auto mt-8 max-w-5xl px-6 sm:mt-12">
        <div className="overflow-hidden rounded-2xl border border-zinc-900/10">
          <div className="hidden grid-cols-[1.2fr_1fr_1fr] bg-[#11333c] text-white md:grid">
            <div className="px-5 py-3 text-xs font-semibold tracking-wide uppercase">
              Step
            </div>
            <div className="px-5 py-3 text-xs font-semibold tracking-wide uppercase">
              India
            </div>
            <div className="px-5 py-3 text-xs font-semibold tracking-wide uppercase">
              International
            </div>
          </div>
          <div className="divide-y divide-zinc-900/10">
            {rows.map((row) => (
              <div
                key={row.step}
                className={`grid gap-2 px-5 py-5 md:grid-cols-[1.2fr_1fr_1fr] md:items-center md:gap-0 ${
                  "featured" in row && row.featured ? "bg-[#f6f7f4]" : "bg-white"
                }`}
              >
                <p className="text-sm font-semibold text-zinc-900">{row.step}</p>
                <p
                  className="text-lg font-bold tracking-tight tabular-nums"
                  style={{ color: brand.tertiary }}
                >
                  {row.india}
                </p>
                <p
                  className="text-lg font-bold tracking-tight tabular-nums"
                  style={{ color: brand.tertiary }}
                >
                  {row.international}
                </p>
              </div>
            ))}
          </div>
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {cards.map((card) => (
            <li
              key={card.label}
              className="rounded-2xl border p-5 text-left"
              style={{
                backgroundColor: brand.cream,
                borderColor: `${brand.ink}14`,
              }}
            >
              <p className="text-2xl font-bold tracking-tight tabular-nums text-zinc-900">
                {card.value}
              </p>
              <p className="mt-1 text-xs font-semibold text-zinc-500">
                {card.unit}
              </p>
              <h3 className="mt-4 text-base font-bold tracking-tight text-zinc-900">
                {card.label}
              </h3>
              <p
                className="mt-2 text-sm font-medium leading-relaxed"
                style={{ color: brand.body }}
              >
                {card.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
