import {
  ArrowUpRight,
  Bell,
  Link2,
  ListOrdered,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import Image, { type StaticImageData } from "next/image";

import { productShots } from "@/lib/product-shots";
import mentionFrequency from "@/public/features/chatgpt/mention-frequency.webp";
import recommendedActions from "@/public/features/chatgpt/recommended-actions.webp";

import { FeatureCell, SectionEyebrow, SectionIntro } from "./shared";

const visualFeatures = [
  {
    icon: ArrowUpRight,
    title: "Brand presence per surface",
    description:
      "See whether each tracked query names you in AI Mode, in AI Overviews, or on only one of the two Google surfaces.",
    image: mentionFrequency,
    alt: productShots.mentionFrequency.alt,
    caption: productShots.mentionFrequency.caption,
    imageClassName: "h-auto w-full origin-top scale-[1.02]",
    wrapClassName: "mt-6 -mb-2 overflow-hidden",
  },
  {
    icon: Trophy,
    title: "Ranked next actions",
    description:
      "When a surface leaves you out, Dodox ranks the pages and sources to pursue so the next run has a clearer path back into the answer.",
    image: recommendedActions,
    alt: productShots.recommendedActions.alt,
    caption: productShots.recommendedActions.caption,
    imageClassName: "mx-auto h-auto w-[92%] max-w-md",
    wrapClassName: "mt-6 overflow-hidden",
  },
] as const satisfies ReadonlyArray<{
  icon: LucideIcon;
  title: string;
  description: string;
  image: StaticImageData;
  alt: string;
  caption: string;
  imageClassName: string;
  wrapClassName: string;
}>;

const textFeatures = [
  {
    icon: ListOrdered,
    title: "Answer position",
    description:
      "When several brands appear, Dodox records where you sit in the answer so a first mention and a late mention stay distinct.",
  },
  {
    icon: Link2,
    title: "Cited pages and sources",
    description:
      "Each run stores the pages Google cites, including your URLs and third-party sources that shape the shortlist.",
  },
  {
    icon: Users,
    title: "Competitors named instead",
    description:
      "See which peers the answer recommends when you are missing, on AI Mode, AI Overviews, or both.",
  },
  {
    icon: Bell,
    title: "Trend tracking and visibility-shift alerts",
    description:
      "Daily runs turn one-off checks into a trend. Visibility-shift alerts flag when presence, position, or citations move.",
  },
] as const satisfies ReadonlyArray<{
  icon: LucideIcon;
  title: string;
  description: string;
}>;

function FeatureTitle({
  icon: Icon,
  children,
}: {
  icon: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <h3 className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900">
      <Icon className="size-4 text-zinc-500" strokeWidth={1.75} aria-hidden />
      {children}
    </h3>
  );
}

export default function AiModeTracks() {
  return (
    <section
      className="border-b border-border bg-zinc-50/80 px-6 py-14 md:px-12 md:py-20"
      aria-labelledby="ai-mode-tracks-heading"
    >
      <SectionIntro
        eyebrow={<SectionEyebrow>What Dodox tracks</SectionEyebrow>}
        title="What Dodox tracks on Google AI Mode and AI Overviews"
        titleId="ai-mode-tracks-heading"
        description="Presence, position, citations, competitors, and change over time. The screens below are live Dodox product UI; the dual-panel examples above are labelled illustrations."
      />

      <div className="mt-10 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2">
        {visualFeatures.map((feature) => (
          <FeatureCell key={feature.title} className="overflow-hidden border-0">
            <FeatureTitle icon={feature.icon}>{feature.title}</FeatureTitle>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-pretty text-zinc-500">
              {feature.description}
            </p>
            <figure className={feature.wrapClassName}>
              <Image
                src={feature.image}
                alt={feature.alt}
                width={feature.image.width}
                height={feature.image.height}
                className={feature.imageClassName}
                sizes="(max-width: 768px) 100vw, 45vw"
                placeholder="blur"
              />
              <figcaption className="mt-3 px-1 text-sm leading-relaxed text-zinc-500">
                {feature.caption}
              </figcaption>
            </figure>
          </FeatureCell>
        ))}
      </div>

      <div className="mt-px grid gap-px overflow-hidden border border-border border-t-0 bg-border md:grid-cols-2">
        {textFeatures.map((feature) => (
          <FeatureCell key={feature.title} className="border-0">
            <FeatureTitle icon={feature.icon}>{feature.title}</FeatureTitle>
            <p className="mt-3 text-[15px] leading-relaxed text-pretty text-zinc-500">
              {feature.description}
            </p>
          </FeatureCell>
        ))}
      </div>
    </section>
  );
}
