import type { CaseStudy } from "../types";

export const lifeProFitnessCaseStudy: CaseStudy = {
  slug: "life-pro-fitness",
  company: "LifePro Fitness",
  title:
    "LifePro Fitness: Best Sellers Rank from #7 to #2 in three weeks",
  dek: "LifePro's Amazon product pages were rewritten so Rufus, Amazon's shopping assistant, could tell what each product is, who it is for, and when to recommend it.",
  category: "Retail · Home fitness",
  lastUpdated: "Dec 2026",
  challenge: {
    heading: "The questions shoppers asked Rufus were missing from the listings",
    body: [
      "LifePro Fitness sells home fitness and recovery equipment: vibration plates, massage guns, and tools people compare carefully before they spend several hundred dollars. Buyers read reviews, ask about noise, storage, and beginner use, then decide.",
      "Those same questions now go to Amazon Rufus. The assistant recommends products it can parse: a clear product type, a use case, a fit for the shopper, and a straight answer to the usual objections. A page written only for keyword rank can still miss that recommendation.",
      "LifePro needed those product pages to be readable to Rufus and findable in classic Amazon search.",
    ],
  },
  approach: {
    heading: "Eleven listing changes, built around how Rufus reads a product page",
    intro: [
      "Dodox reworked LifePro's key Amazon product detail pages against an 11-point checklist. Each change made the listing easier to retrieve, easier to interpret, and easier to recommend.",
    ],
    steps: [
      {
        title: "Place each product in the right browse node",
        body: "Listings moved into the most specific category that matched the product, so Rufus could connect the item to the intent behind a query.",
        bullets: [
          "Tighter subcategories where the old node was too broad",
          "Less ambiguity about what the product actually is",
          "A better fit for category-specific questions",
        ],
      },
      {
        title: "Name the product in plain noun phrases",
        body: 'Titles and bullets were rewritten around product type, core function, and use case. "Vibration Plate for Fitness" became "Whole-Body Vibration Plate for Lymphatic Drainage and Muscle Recovery."',
        bullets: [
          "Clearer mapping to how Rufus parses a query and clusters intent",
        ],
      },
      {
        title: "Make the images carry the same facts as the copy",
        body: "Generic lifestyle photos gave way to labeled infographics, what-is-included shots, and diagrams for dimensions and use. Text and images stated the same claims.",
        bullets: [
          "The assistant had more than one place to confirm a claim",
        ],
      },
      {
        title: "Keep price, stock, and delivery steady",
        body: "Pricing stayed consistent, delivery windows were explicit, and stock signals were reliable. Rufus is more likely to recommend a listing when the purchase looks predictable.",
        bullets: [
          "Fewer surprises between the recommendation and checkout",
        ],
      },
      {
        title: "Complete the backend attributes",
        body: "Amazon catalog fields were filled in so the listing had more to match against.",
        bullets: [
          "Function: recovery, strength, circulation",
          "Audience: beginners, people in rehab",
          "Setting: home gym, small rooms",
          "Compatibility: bands and accessories",
        ],
      },
      {
        title: "Answer the objections shoppers already raise",
        body: "Copy covered the concerns that show up in reviews and Q&A: noise, storage, and whether the product suits a beginner.",
        bullets: [
          "Trust details that match the way Rufus answers a conversational question",
        ],
      },
      {
        title: "Put real use cases on the page",
        body: "The listings described recovery after a workout, low-impact movement for joint pain, and training in a small space. Those scenes expand the questions a product can reasonably answer.",
      },
      {
        title: "Tie each feature to an outcome",
        body: 'Specifications were rewritten as results. "120W motor" became "delivers consistent full-body activation for muscle engagement and recovery."',
        bullets: [
          "Easier for a shopper to judge, and easier for Rufus to explain",
        ],
      },
      {
        title: "Write for the questions people actually ask",
        body: 'Natural questions went onto the page itself, such as "Is this suitable for beginners?" and "Can it be used in a small apartment?"',
      },
      {
        title: "Cover seller and customer Q&A in full",
        body: "Open questions were answered with use cases, compatibility, and limits, so the listing left less for the assistant to guess.",
      },
      {
        title: "Reuse the language from reviews",
        body: "Recurring complaints and the features people praised were pulled from reviews and written back into the product copy, in the words buyers already use.",
      },
    ],
  },
  results: {
    heading: "Rank moved every week, from #7 to #2",
    intro: [
      "Within three weeks, LifePro Fitness's Best Sellers Rank moved from #7 to #5, then #3, then #2. Rufus surfaced the product on more non-branded, intent-led recommendations. Conversion improved as the positioning lined up with what buyers were asking.",
    ],
    metrics: [
      {
        value: "#7 → #2",
        label: "Best Sellers Rank",
        detail:
          "Rank climbed from #7 at the start, to #5 in week one, #3 in week two, and #2 in week three.",
        figure: {
          src: "/case-studies/life-pro-fitness/bsr-rank.webp",
          alt: "Chart showing LifePro Fitness Best Sellers Rank improving from #7 to #2 over three weeks",
          caption:
            "Best Sellers Rank moved from #7 to #2 across the three weeks after the Rufus listing work",
          width: 1024,
          height: 661,
        },
      },
      {
        value: "3 weeks",
        label: "Time to the new rank",
        detail:
          "The rank improved in each week of the window, while Rufus recommendations spread to more non-branded queries.",
      },
      {
        value: "↑",
        label: "Conversion",
        detail:
          "Pages that matched the questions buyers were already asking converted better.",
      },
    ],
  },
  closing: {
    heading: "Amazon recommendations now depend on being understood",
    body: [
      "Keyword rank still matters. Rufus adds a second test: can the assistant tell what the product is, who it helps, and why this listing answers the question? LifePro rebuilt its product pages for that test, and Best Sellers Rank moved inside three weeks.",
      "Dodox treated each product page as something an assistant has to read, match, and recommend. The commercial result showed up in the same window as the listing work.",
    ],
  },
};
