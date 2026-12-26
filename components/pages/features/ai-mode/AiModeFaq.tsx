import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const faqs = [
  {
    question: "What is a Google AI Mode tracker?",
    answer:
      "A Google AI Mode tracker records whether your brand is named in Google AI Mode answers, where it sits in the answer, which pages get cited, and which competitors appear instead. Dodox runs the same buyer queries on AI Mode and AI Overviews so you can compare the two Google surfaces.",
  },
  {
    question: "How is AI Mode different from AI Overviews?",
    answer:
      "AI Mode writes a longer synthesized answer and supports follow-up questions. AI Overviews compress the answer into a short block above classic results, where visibility is closer to being named or left out. Google can name different brands and cite different pages for the same query on each surface.",
  },
  {
    question: "Can I be in AI Overviews but missing from AI Mode?",
    answer:
      "Yes. The two surfaces often disagree. In Dodox's day-one study of 660 US-English queries, AI Mode and AI Overviews shared an average of 33% of cited sites, and 10% of searches had no cited site in common. A brand can be named on one surface and absent on the other.",
  },
  {
    question: "Does Dodox track unlinked mentions?",
    answer:
      "Yes. Dodox scores a mention when the answer names your brand or an alias, even if the answer does not link to your site. Citations are tracked separately as the pages and sources the answer uses.",
  },
  {
    question: "Can agencies track AI Mode across multiple clients?",
    answer:
      "Yes. Agencies can keep each client in a separate workspace with its own prompts, competitors, and markets, then switch between clients from one account.",
  },
] as const;

export default function AiModeFaq() {
  return (
    <section
      className="border-b border-border px-6 py-14 md:px-12 md:py-20"
      aria-labelledby="ai-mode-faq-heading"
    >
      <p className="text-sm font-medium tracking-wide text-[#2462ff]">FAQs</p>
      <h2
        id="ai-mode-faq-heading"
        className="mt-2 text-2xl font-medium tracking-tight md:text-3xl"
      >
        What teams ask about Google AI Mode tracking
      </h2>

      <Accordion defaultValue={["item-0"]} className="mt-10 max-w-3xl">
        {faqs.map((faq, index) => (
          <AccordionItem
            key={faq.question}
            value={`item-${index}`}
            className="border-b border-border"
          >
            <AccordionTrigger className="py-5 text-base font-medium hover:no-underline">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-[15px] leading-relaxed text-zinc-500">
              <p className="max-w-2xl text-pretty">{faq.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
