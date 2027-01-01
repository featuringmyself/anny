import { brand } from "@/components/Home/brand";
import { RegisterCtaLink } from "@/components/register-cta-link";
import { TalkToSalesButton } from "@/components/talk-to-sales";
import { Button } from "@/components/ui/button";

export default function CompareCta() {
  return (
    <section
      className="w-full overflow-hidden rounded-2xl"
      style={{ backgroundColor: brand.dark }}
      aria-labelledby="compare-cta-heading"
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center px-6 py-16 text-center sm:py-20">
        <h2
          id="compare-cta-heading"
          className="text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-4xl"
        >
          Start with a published monthly price
        </h2>
        <p className="mt-5 max-w-md text-base leading-relaxed font-medium text-neutral-200/90 sm:text-lg">
          AI Monitoring is $19/mo after a free first month. The SEO &amp; GEO
          Agent is $150/mo and includes Monitoring.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            size="lg"
            className="h-12 cursor-pointer rounded-lg border border-transparent px-6 text-base font-semibold text-[#11333c] hover:bg-white"
            style={{ backgroundColor: brand.lime }}
            render={<RegisterCtaLink source="compare-cta" />}
          >
            Start tracking
          </Button>
          <TalkToSalesButton
            size="lg"
            variant="outline"
            className="h-12 rounded-lg border-white/80 bg-transparent px-6 text-base font-semibold text-white hover:bg-white hover:text-[#11333c]"
            source="compare-cta"
          />
        </div>
      </div>
    </section>
  );
}
