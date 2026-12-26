import Image from "next/image";

import { brand } from "@/components/Home/brand";
import ProductShotFigure from "@/components/product-shot-figure";
import { AUDIT_FIX_TURNAROUND } from "@/lib/audit-fix-pricing";
import { productShots } from "@/lib/product-shots";
import { auditFixSteps } from "./content";

const stepMedia = [
  {
    kind: "image" as const,
    src: "/partnership/agencies/ws-prompt-tracking.webp",
    alt: productShots.promptTracking.alt,
    caption: productShots.promptTracking.caption,
  },
  {
    kind: "video" as const,
    src: "/services/videos/brand-visibility.webm",
    alt: "Brand visibility standing across AI engines",
    caption: "Brand visibility standing across AI engines.",
  },
  {
    kind: "image" as const,
    src: "/partnership/agencies/feature-action-plans.webp",
    alt: productShots.actionPlans.alt,
    caption: productShots.actionPlans.caption,
  },
  {
    kind: "image" as const,
    src: "/metrics/searchQueries.webp",
    alt: productShots.searchQueries.alt,
    caption: productShots.searchQueries.caption,
  },
] as const;

export default function AuditFixHow() {
  return (
    <section
      className="w-full rounded-2xl bg-white py-6 sm:py-16 md:py-20"
      aria-labelledby="audit-offer-how-heading"
    >
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2
          id="audit-offer-how-heading"
          className="text-[1.25rem] font-bold tracking-tight sm:text-3xl md:text-[2.25rem]"
          style={{ color: brand.tertiary }}
        >
          From brief to report
        </h2>
        <p
          className="mx-auto mt-1.5 max-w-lg text-[13px] font-medium leading-snug sm:mt-4 sm:text-lg sm:leading-relaxed"
          style={{ color: brand.body }}
        >
          Four steps. {AUDIT_FIX_TURNAROUND} once prompts are locked.
        </p>
      </div>

      {/* Mobile: dense numbered list — full copy, no tall media */}
      <ol className="mx-auto mt-4 flex max-w-5xl flex-col px-4 sm:hidden">
        {auditFixSteps.map((item) => (
          <li
            key={item.step}
            className="flex gap-2.5 border-t border-zinc-900/10 py-2.5 first:border-t-0 first:pt-0"
          >
            <span
              className="mt-0.5 shrink-0 text-[11px] font-bold tabular-nums"
              style={{ color: brand.tertiary }}
            >
              {item.step}
            </span>
            <div className="min-w-0">
              <h3 className="text-[13px] font-bold tracking-tight text-zinc-900">
                {item.title}
              </h3>
              <p
                className="mt-0.5 text-[12px] font-medium leading-snug"
                style={{ color: brand.body }}
              >
                {item.body}
              </p>
            </div>
          </li>
        ))}
      </ol>

      {/* Desktop media cards */}
      <ol className="mx-auto mt-12 hidden max-w-5xl gap-4 px-6 sm:grid sm:grid-cols-2 lg:grid-cols-4">
        {auditFixSteps.map((item, i) => {
          const media = stepMedia[i];
          return (
            <li
              key={item.step}
              className="overflow-hidden rounded-2xl border text-left"
              style={{
                backgroundColor: brand.cream,
                borderColor: `${brand.ink}14`,
              }}
            >
              <ProductShotFigure
                caption={media.caption}
                mediaClassName="aspect-16/10"
              >
                {media.kind === "video" ? (
                  <video
                    className="absolute inset-0 h-full w-full object-cover object-top"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={media.alt}
                  >
                    <source src={media.src} type="video/webm" />
                  </video>
                ) : (
                  <Image
                    src={media.src}
                    alt={media.alt}
                    fill
                    className="object-cover object-top"
                    sizes="25vw"
                  />
                )}
              </ProductShotFigure>
              <div className="p-5">
                <span
                  className="text-xs font-bold tabular-nums"
                  style={{ color: brand.tertiary }}
                >
                  {item.step}
                </span>
                <h3 className="mt-1.5 text-base font-bold tracking-tight text-zinc-900">
                  {item.title}
                </h3>
                <p
                  className="mt-2 text-sm font-medium leading-relaxed"
                  style={{ color: brand.body }}
                >
                  {item.body}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
