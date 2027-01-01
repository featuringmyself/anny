import JsonLd from "@/components/JsonLd";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  webpageJsonLd,
} from "@/lib/seo";

import CompareCta from "./CompareCta";
import CompareFaq from "./CompareFaq";
import CompareHero from "./CompareHero";
import ComparePrices from "./ComparePrices";
import CompareProof from "./CompareProof";
import {
  CompareCompetitorBetter,
  CompareMethod,
  CompareNarrative,
  CompareProducts,
} from "./CompareSections";
import CompareSources from "./CompareSources";
import { COMPARE_CHECKED_ISO, type CompareContent } from "./types";
import VsMatrix from "./VsMatrix";
import VsVerdict from "./VsVerdict";

export default function ComparePage({ content }: { content: CompareContent }) {
  return (
    <>
      <JsonLd
        data={webpageJsonLd({
          path: content.slug,
          title: content.title,
          description: content.description,
          dateModified: COMPARE_CHECKED_ISO,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: `Dodox vs ${content.competitor}`, path: content.slug },
        ])}
      />
      <JsonLd data={faqJsonLd(content.faqs)} />

      <CompareHero
        competitor={content.competitor}
        productName={content.productName}
        headline={content.headline}
        shortAnswer={content.shortAnswer}
        prices={content.prices}
      />
      <CompareMethod method={content.method} />
      <CompareProducts
        competitor={content.competitor}
        products={content.products}
        prices={content.prices}
      />
      <VsMatrix
        competitor={content.productName}
        heading="At a glance"
        intro="Who each product is for, what it is strong at, where it is limited, and the published starting price."
        rows={content.glance}
        headingId="compare-glance-heading"
        layout="pairs"
      />
      <VsMatrix
        competitor={content.productName}
        heading="Capability checks"
        intro="Specific values, not a row of matching checkmarks. A cell says what the vendor's current page supports."
        rows={content.matrix}
        headingId="compare-matrix-heading"
        sectionId="compare-capabilities"
      />
      <CompareNarrative sections={content.sections} />
      <CompareProof />
      <CompareCompetitorBetter
        competitor={content.competitor}
        points={content.competitorBetter}
      />
      <ComparePrices
        competitor={content.productName}
        note={content.pricingNote}
        prices={content.prices}
        rows={content.pricing}
      />
      <VsVerdict
        competitor={content.competitor}
        pickDodoxWhen={content.pickDodox}
        pickCompetitorWhen={content.pickCompetitor}
        useBothWhen={content.useBoth}
      />
      <CompareFaq faqs={content.faqs} />
      <CompareSources slug={content.slug} sources={content.sources} />
      <CompareCta />
    </>
  );
}
