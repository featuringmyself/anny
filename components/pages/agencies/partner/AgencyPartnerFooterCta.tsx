import { brand } from "@/components/Home/brand";

import AgencyPartnerCta from "./AgencyPartnerCta";

export default function AgencyPartnerFooterCta() {
  return (
    <section
      className="w-full overflow-hidden rounded-2xl"
      style={{ backgroundColor: brand.dark }}
      aria-labelledby="agency-cta-heading"
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center px-6 py-20 text-center sm:py-24">
        <h2
          id="agency-cta-heading"
          className="text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-4xl"
        >
          Ready to productize AI visibility retainers?
        </h2>
        <p className="mt-5 max-w-md text-base font-medium leading-relaxed text-neutral-200/90 sm:text-lg">
          Fifteen minutes to map your first three co branded briefs, wholesale
          pricing, and how DodoxHq reporting lands under your brand.
        </p>
        <div className="mt-9">
          <AgencyPartnerCta tone="dark" />
        </div>
      </div>
    </section>
  );
}
