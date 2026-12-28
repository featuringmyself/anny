import type { CaseStudy } from "../types";

export const winnDixieCaseStudy: CaseStudy = {
  slug: "winn-dixie",
  company: "Winn-Dixie",
  title: "Winn-Dixie: ChatGPT visibility up 5× during the pilot",
  dek: "A century-old grocery brand rebuilt how it shows up when shoppers ask ChatGPT and similar assistants where to buy food, what to cook, and which store fits a budget.",
  category: "Retail · Grocery",
  lastUpdated: "Dec 2026",
  challenge: {
    heading: "Grocery discovery was moving into AI answers",
    body: [
      "As Southeastern Grocers prepared to rebrand as The Winn-Dixie Company, the brand had to stay useful to shoppers who were changing how they start a grocery trip. More of those trips now begin with a question to an AI assistant.",
      "Classic search volume was declining for the first time in 20 years as shoppers moved into conversational tools. The grocers named in those answers would shape the next stretch of discovery.",
    ],
    bullets: [
      "61% of US consumers were already using AI tools for meal planning and grocery shopping",
      "66% of Hispanic adults, a core demographic in Florida markets, were using ChatGPT and similar platforms",
      "Google search volume was falling as those grocery questions moved into conversational AI",
    ],
  },
  approach: {
    heading: "Start from the grocery questions shoppers actually ask",
    intro: [
      "Dodox ran a generative engine optimization program across ChatGPT, Gemini, and related answer surfaces. The work started from how shoppers talk about groceries, then built the content and citations those answers pull from.",
    ],
    steps: [
      {
        title: "Map the prompts behind grocery decisions",
        body: "Dodox's prompt research looked at how Winn-Dixie's shoppers, especially budget-conscious families in Florida, ask AI about food.",
        bullets: [
          "Meal prep and affordability",
          "Cooking skills and where to buy ingredients",
          "Community and nutrition",
        ],
      },
      {
        title: "Publish recipes those prompts can use",
        body: "From that research, Dodox guided hundreds of recipes written for current grocery questions and for Winn-Dixie's voice. Each piece was built to show up on high-intent AI searches and to show the brand's value.",
      },
      {
        title: "Earn citations on pages models already retrieve",
        body: "The program strengthened Winn-Dixie's presence on high-authority references and blogs that answer engines already cite, so a model recommending a Southern grocer had a credible page to point to.",
        figure: {
          src: "/case-studies/winn-dixie/increasing-citations.jpg",
          alt: "Wikipedia article Cuisine of the Southern United States with Winn-Dixie highlighted under Southern food in grocery stores",
          caption:
            "Winn-Dixie named on the Wikipedia page for Cuisine of the Southern United States, a source answer engines already retrieve",
          width: 1024,
          height: 711,
        },
      },
    ],
  },
  results: {
    heading: "Visibility, share of mentions, and traffic all moved",
    intro: [
      "Over the pilot, ChatGPT visibility rose fivefold, Winn-Dixie took a larger share of grocery-store mentions, and chatgpt.com became a meaningful source of site visits. Visitors from AI platforms also showed higher purchase intent than visitors from traditional search.",
    ],
    metrics: [
      {
        value: "5×",
        label: "AI visibility lift",
        detail:
          "Winn-Dixie's ChatGPT visibility score rose 500% over the pilot, with month-over-month growth. Perplexity climbed on the same window.",
        figure: {
          src: "/case-studies/winn-dixie/chatgpt-visibility.jpg",
          alt: "Line chart of Winn-Dixie ChatGPT and Perplexity visibility scores rising from April to August",
          caption:
            "ChatGPT visibility rose 500% from April to August, with Perplexity rising alongside it",
          width: 1024,
          height: 661,
        },
      },
      {
        value: "32%",
        label: "Share of voice gain",
        detail:
          "Winn-Dixie's share of grocery-store mentions in ChatGPT answers rose 32%, taking share from competitors including Publix and Kroger.",
        figure: {
          src: "/case-studies/winn-dixie/share-of-voice.jpg",
          alt: "Pie charts comparing Winn-Dixie ChatGPT share of voice pre-pilot versus today against Kroger, Publix, Sedanos, and Walmart",
          caption:
            "Share of voice in ChatGPT, pre-pilot versus today, against Kroger, Publix, Sedanos, and Walmart",
          width: 1024,
          height: 662,
        },
      },
      {
        value: "3×",
        label: "Traffic growth",
        detail:
          "ChatGPT went from a small traffic source to sending more organic visits than Instagram, Facebook, and Yelp combined.",
        figure: {
          src: "/case-studies/winn-dixie/traffic-acquisition.jpg",
          alt: "GA4 traffic acquisition chart showing chatgpt.com sessions overtaking Instagram, Facebook, and Yelp",
          caption:
            "chatgpt.com sessions on Winn-Dixie.com, late 2024 into August 2025, versus Instagram, Facebook, and Yelp",
          width: 1024,
          height: 359,
        },
      },
      {
        value: "5×",
        label: "Higher purchase intent",
        detail:
          "Visitors from AI platforms showed purchase intent five times higher than visitors from traditional search.",
      },
    ],
  },
  closing: {
    heading: "Grocery answers are already being written by AI",
    body: [
      "Shoppers are asking assistants what to cook, where to shop, and which store fits a budget. A grocer that is absent from those answers loses the trip before a search results page ever loads.",
      "Dodox tracks how ChatGPT, Gemini, Perplexity, and Google AI answers mention a brand, which sources they cite, and whether that visibility is moving week to week. Winn-Dixie's pilot is the retail version of that work: prompt research, content the answers can use, and citations on pages models already trust.",
    ],
  },
};
