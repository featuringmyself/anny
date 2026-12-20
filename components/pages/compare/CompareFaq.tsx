import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { brand } from "@/components/Home/brand";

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
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <h2
          id="compare-faq-heading"
          className="text-[1.75rem] leading-tight font-bold tracking-tight sm:text-3xl"
          style={{ color: brand.tertiary }}
        >
          Questions this comparison still gets
        </h2>
        <Accordion defaultValue={["item-0"]} className="mt-8">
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
      </div>
    </section>
  );
}
