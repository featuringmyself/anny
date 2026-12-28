import Image from "next/image";

import { brand } from "@/components/Home/brand";
import { cn } from "@/lib/utils";
import LazyVideo from "@/components/lazy-video";
import ProductShotFigure from "@/components/product-shot-figure";
import { productShots } from "@/lib/product-shots";
import aiSources from "@/public/metrics/aiSources.webp";
import brandVisibilityPoster from "@/public/services/videos/posters/brand-visibility.webp";
import comparisonPoster from "@/public/services/videos/posters/comparison.webp";

/**
 * One job: show what the product does.
 * Three capabilities (Miller / chunking), alternating media, no card chrome
 * unless needed for interaction.
 */
const features = [
  {
    title: "See your AI visibility",
    body: "One view of how often ChatGPT, Claude, Gemini, and Perplexity mention you. Tracked daily so shifts are obvious.",
    video: "/services/videos/comparison.webm",
    poster: comparisonPoster,
    shot: productShots.platformComparison,
    mediaFirst: false,
  },
  {
    title: "Find the sources that skip you",
    body: "AI cites specific pages. See which ones drive answers, who wrote them, and where competitors show up instead.",
    image: aiSources,
    shot: productShots.aiSources,
    mediaFirst: true,
  },
  {
    title: "Read every word AI says",
    body: "Full responses, sentiment, and mention history. Know the narrative before it hardens.",
    video: "/services/videos/brand-visibility.webm",
    poster: brandVisibilityPoster,
    shot: productShots.engineAnswers,
    mediaFirst: false,
  },
] as const;

export default function Metric() {
  return (
    <section
      className="w-full rounded-2xl bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="metrics-heading"
    >
      <h2
        id="metrics-heading"
        className="mx-auto max-w-3xl px-6 text-center text-[1.75rem] leading-tight font-bold tracking-tight sm:text-3xl md:text-[2.4rem]"
        style={{ color: brand.tertiary }}
      >
        Monitoring that tells the truth
      </h2>
      <p
        className="mx-auto mt-4 max-w-lg px-6 text-center text-base font-medium leading-relaxed sm:text-lg"
        style={{ color: brand.body }}
      >
        Know what changed. Then decide what to ship next.
      </p>

      <ul className="mx-auto mt-14 flex max-w-5xl flex-col gap-16 px-6 lg:mt-16 lg:gap-20">
        {features.map((feature) => (
          <li
            key={feature.title}
            className="grid items-center gap-8 md:grid-cols-2 md:gap-12"
          >
            <ProductShotFigure
              caption={feature.shot.caption}
              className={cn(
                "rounded-2xl",
                feature.mediaFirst ? "order-2 md:order-1" : "order-2 md:order-2",
              )}
              mediaClassName="aspect-16/10"
              style={{ backgroundColor: brand.cream }}
            >
              {"video" in feature ? (
                <LazyVideo
                  src={feature.video}
                  poster={feature.poster}
                  alt={feature.shot.alt}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              ) : (
                <Image
                  src={feature.image}
                  alt={feature.shot.alt}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              )}
            </ProductShotFigure>
            <header
              className={
                feature.mediaFirst
                  ? "order-1 md:order-2"
                  : "order-1 md:order-1"
              }
            >
              <h3
                className="text-2xl font-bold tracking-tight sm:text-[1.75rem]"
                style={{ color: brand.tertiary }}
              >
                {feature.title}
              </h3>
              <p
                className="mt-3 max-w-md text-[15px] font-medium leading-relaxed sm:text-base"
                style={{ color: brand.bodyStrong }}
              >
                {feature.body}
              </p>
            </header>
          </li>
        ))}
      </ul>
    </section>
  );
}
