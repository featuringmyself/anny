import { brand } from "@/components/Home/brand";
import { RegisterCtaLink } from "@/components/register-cta-link";
import { TalkToSalesButton } from "@/components/talk-to-sales";
import { Button } from "@/components/ui/button";

import { CompareHeading } from "./CompareSections";

type VsVerdictProps = {
  competitor: string;
  pickDodoxWhen: readonly string[];
  pickCompetitorWhen: readonly string[];
  useBothWhen: readonly string[];
};

function ChoiceList({
  items,
  light = false,
}: {
  items: readonly string[];
  light?: boolean;
}) {
  return (
    <ul className="mt-6 space-y-4">
      {items.map((item) => (
        <li
          key={item}
          className="border-b pb-4 text-base leading-snug font-medium last:border-b-0 last:pb-0"
          style={{
            borderColor: light ? "rgba(255,255,255,0.12)" : `${brand.ink}18`,
            color: light ? "#f4f7f7" : brand.bodyStrong,
          }}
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
      id="compare-verdict"
      className="w-full scroll-mt-24 rounded-2xl bg-white"
      aria-labelledby="compare-verdict-heading"
    >
      <CompareHeading
        id="compare-verdict-heading"
        title="Who should pick which"
        intro="Choose by the job in front of the team, including the cases where Dodox is the wrong purchase."
      />

      <div className="mx-auto grid max-w-6xl items-stretch gap-4 px-6 pt-10 pb-16 sm:gap-5 sm:pb-20 md:grid-cols-3">
        <article
          className="flex h-full flex-col rounded-2xl border p-7 text-left sm:p-8"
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
          <div className="mt-auto flex flex-col gap-3 pt-8">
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
          className="flex h-full flex-col rounded-2xl p-7 text-left sm:p-8"
          style={{ backgroundColor: brand.dark }}
        >
          <h3 className="text-[11px] font-bold tracking-[0.08em] text-[#93E85F] uppercase">
            Choose {competitor} when
          </h3>
          <ChoiceList items={pickCompetitorWhen} light />
        </aside>

        <aside
          aria-label="When to use both"
          className="flex h-full flex-col rounded-2xl border p-7 text-left sm:p-8"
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
    </section>
  );
}
