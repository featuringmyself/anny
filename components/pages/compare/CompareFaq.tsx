import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { brand } from "@/components/Home/brand";

import { CompareHeading } from "./CompareSections";
import type { CompareFaq as CompareFaqItem } from "./types";

export default function CompareFaq({
  faqs,
}: {
  faqs: readonly CompareFaqItem[];
}) {
  return (
    <section
      className="w-full rounded-2xl bg-white"
      aria-labelledby="compare-faq-heading"
    >
      <CompareHeading
        id="compare-faq-heading"
        title="Questions this comparison still gets"
      />
      <Accordion defaultValue={["item-0"]} className="mx-auto mt-8 max-w-2xl px-6 pb-16 sm:pb-20">
        {faqs.map((faq, index) => (
          <AccordionItem
            key={faq.question}
            value={`item-${index}`}
            className="border-b border-zinc-900/10"
          >
            <AccordionTrigger className="py-5 text-base font-semibold hover:no-underline">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-base leading-relaxed">
              <p style={{ color: brand.body }}>{faq.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
