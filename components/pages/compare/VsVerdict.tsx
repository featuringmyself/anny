import { brand } from "@/components/Home/brand";
import { RegisterCtaLink } from "@/components/register-cta-link";
import { TalkToSalesButton } from "@/components/talk-to-sales";
import { Button } from "@/components/ui/button";

type VsVerdictProps = {
  competitor: string;
  pickDodoxWhen: readonly string[];
  pickCompetitorWhen: readonly string[];
  useBothWhen: readonly string[];
};

function ChoiceList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-6 space-y-4">
      {items.map((item) => (
        <li
          key={item}
          className="border-b pb-4 text-base leading-snug font-medium last:border-b-0 last:pb-0"
          style={{ borderColor: `${brand.ink}18`, color: brand.bodyStrong }}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function VsVerdict({
  competitor,
  pickDodoxWhen,
  pickCompetitorWhen,
  useBothWhen,
}: VsVerdictProps) {
  return (
    <section
      className="w-full rounded-2xl bg-white"
      aria-labelledby="compare-verdict-heading"
    >
      <div className="mx-auto max-w-3xl px-6 pt-16 text-center sm:pt-20">
        <h2
          id="compare-verdict-heading"
          className="text-[1.75rem] leading-tight font-bold tracking-tight sm:text-3xl"
          style={{ color: brand.tertiary }}
        >
          Who should pick which
        </h2>
        <p
          className="mx-auto mt-4 max-w-2xl text-base font-medium leading-relaxed sm:text-lg"
          style={{ color: brand.body }}
        >
          Choose by the job in front of the team, including the cases where
          Dodox is the wrong purchase.
        </p>
      </div>

      <div className="mx-auto grid max-w-6xl gap-4 px-6 pt-10 sm:gap-5 md:grid-cols-3">
        <article
          className="rounded-2xl border p-7 text-left sm:p-8"
          style={{
            backgroundColor: brand.cream,
            borderColor: brand.ink,
            outline: `2px solid ${brand.lime}`,
          }}
        >
          <h3
            className="text-[11px] font-bold tracking-[0.08em] uppercase"
            style={{ color: brand.tertiary }}
          >
            Choose Dodox when
          </h3>
          <ChoiceList items={pickDodoxWhen} />
          <div className="mt-8 flex flex-col gap-3">
            <Button
              size="lg"
              className="h-12 rounded-lg border border-zinc-900 bg-brand px-6 text-base font-semibold text-white shadow-sm hover:bg-emerald-50 hover:text-black"
              render={<RegisterCtaLink source="compare-verdict" />}
            >
              Start tracking
            </Button>
            <TalkToSalesButton
              className="h-12 cursor-pointer rounded-lg border border-zinc-900 bg-white px-6 text-base font-semibold text-zinc-900 shadow-sm hover:bg-zinc-900 hover:text-white"
              size="lg"
              source="compare-verdict"
            />
          </div>
        </article>

        <aside
          aria-label={`When to choose ${competitor}`}
          className="rounded-2xl p-7 text-left sm:p-8"
          style={{ backgroundColor: brand.dark }}
        >
          <h3 className="text-[11px] font-bold tracking-[0.08em] text-white/45 uppercase">
            Choose {competitor} when
          </h3>
          <ul className="mt-6 space-y-4">
            {pickCompetitorWhen.map((item) => (
              <li
                key={item}
                className="border-b border-white/10 pb-4 text-base leading-snug font-medium text-neutral-200/90 last:border-b-0 last:pb-0"
              >
                {item}
              </li>
            ))}
          </ul>
        </aside>

        <aside
          aria-label="When to use both"
          className="rounded-2xl border p-7 text-left sm:p-8"
          style={{ backgroundColor: brand.peach, borderColor: brand.ink }}
        >
          <h3
            className="text-[11px] font-bold tracking-[0.08em] uppercase"
            style={{ color: brand.tertiary }}
          >
            Use both when
          </h3>
          <ChoiceList items={useBothWhen} />
        </aside>
      </div>
      <div className="pb-16 sm:pb-20" />
    </section>
  );
}
