/**
 * Canonical pricing. Used by the pricing page UI and by
 * SoftwareApplication / Offer JSON-LD so visible prices and schema stay aligned.
 */

import { PRODUCT_REGISTER_URL } from "@/lib/site";

export type PricingCtaHref =
  | typeof PRODUCT_REGISTER_URL
  | "/services"
  | "sales";

export type PricingPlan = {
  id: string;
  name: string;
  /** Display string, e.g. "$300". */
  price: string;
  /** Numeric USD for Schema.org Offer.price */
  priceAmount: number;
  period: string;
  description: string;
  cta: string;
  featured: boolean;
  badge?: string;
  highlights: readonly string[];
  highlightsIntro?: string;
  href: PricingCtaHref;
  /** First-month (or intro) offer display, e.g. "Free". */
  introPrice?: string;
  introPriceAmount?: number;
  /** Short label under the intro price, e.g. "first month". */
  introLabel?: string;
  /** Offer ribbon / badge, e.g. "First month free". */
  offerBadge?: string;
};

/** Main product: AI agents */
export const agentPlans: PricingPlan[] = [
  {
    id: "seo-geo-agent",
    name: "SEO & GEO Agent",
    price: "$300",
    priceAmount: 300,
    period: "/mo",
    description:
      "SEO & GEO agent that ships the work, and full AI Monitoring included.",
    cta: "Get started",
    href: PRODUCT_REGISTER_URL,
    featured: true,
    badge: "Includes Monitoring",
    highlightsIntro: "Everything in AI Monitoring, plus:",
    highlights: [
      "SEO & GEO content agent",
      "Prompt and citation optimization",
      "Competitor share-of-voice",
      "Weekly action plans",
      "Priority support",
    ],
  },
  {
    id: "ai-monitoring",
    name: "AI Monitoring",
    price: "$50",
    priceAmount: 50,
    period: "/mo",
    introPrice: "Free",
    introPriceAmount: 0,
    introLabel: "first month",
    offerBadge: "First month free",
    description:
      "Track how ChatGPT, Gemini, Perplexity, and AI Mode mention your brand, and get alerts when it changes.",
    cta: "Get started",
    href: PRODUCT_REGISTER_URL,
    featured: false,
    highlights: [
      "Brand mention tracking",
      "Citation & source monitoring",
      "Sentiment signals",
      "Visibility shift alerts",
      "Shared team dashboard",
      "Weekly digests",
    ],
  },
];

/** Managed services: compact callout, not the main grid */
export const servicesOffer = {
  name: "Managed Services",
  price: "$250",
  priceAmount: 250,
  period: "/mo",
  startingLabel: "Starting at",
  description:
    "Hands-on GEO, AEO, and AI visibility retainers. Strategy, audits, and execution sized to your brand.",
  cta: "Explore services",
  href: "/services" as const,
  highlights: [
    "Custom GEO & AEO strategy",
    "Performance audits",
    "Managed execution",
    "Team training",
  ],
} as const;

/** @deprecated Prefer agentPlans; kept for any leftover imports during migration. */
export const pricingTiers = agentPlans;

type PricedOfferHref =
  | typeof PRODUCT_REGISTER_URL
  | "/services"
  | "/pricing";

/** Numeric USD amounts for Schema.org Offer.price */
export function pricedOffers(): {
  name: string;
  price: string;
  priceCurrency: "USD";
  description: string;
  href: PricedOfferHref;
}[] {
  const agents = agentPlans.map((plan) => {
    const href: PricedOfferHref =
      plan.href === "sales"
        ? "/pricing"
        : plan.href === "/services"
          ? "/services"
          : PRODUCT_REGISTER_URL;

    const description =
      plan.introPrice && plan.introLabel
        ? `${plan.description} ${plan.introPrice} ${plan.introLabel}, then ${plan.price}${plan.period}.`
        : plan.description;

    return {
      name: plan.name,
      price: String(plan.priceAmount),
      priceCurrency: "USD" as const,
      description,
      href,
    };
  });

  return [
    ...agents,
    {
      name: servicesOffer.name,
      price: String(servicesOffer.priceAmount),
      priceCurrency: "USD" as const,
      description: servicesOffer.description,
      href: "/services",
    },
  ];
}
