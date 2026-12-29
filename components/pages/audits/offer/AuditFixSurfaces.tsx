import Image from "next/image";
import Link from "next/link";

import { brand } from "@/components/Home/brand";
import ProductShotFigure from "@/components/product-shot-figure";
import { auditFixSurfaces } from "./content";

export default function AuditFixSurfaces() {
  return (
    <section
      className="w-full overflow-hidden rounded-2xl"
      style={{ backgroundColor: brand.cream }}
      aria-labelledby="audit-offer-surfaces-heading"
    >
      <div className="mx-auto max-w-3xl px-4 pt-6 text-center sm:px-6 sm:pt-16 md:pt-20">
        <h2
          id="audit-offer-surfaces-heading"
          className="text-[1.25rem] leading-tight font-bold tracking-tight sm:text-3xl md:text-[2.25rem]"
          style={{ color: brand.tertiary }}
        >
          Three places you win or lose
        </h2>
        <p
          className="mx-auto mt-1.5 max-w-lg text-[13px] font-medium leading-snug sm:mt-4 sm:text-lg sm:leading-relaxed"
          style={{ color: brand.body }}
        >
          Site, content, and authority. We dig into all three, then rank what
          closes the gap.
        </p>
      </div>

      {/* Mobile: compact rows with thumb */}
      <ol className="mx-auto mt-4 flex max-w-5xl flex-col gap-1.5 px-3.5 pb-5 sm:hidden">
        {auditFixSurfaces.map((surface, i) => (
          <li key={surface.title}>
            <figure
              className="overflow-hidden rounded-lg border bg-white text-left"
              style={{ borderColor: `${brand.ink}14` }}
            >
              <div className="flex gap-2.5">
                <div className="relative w-[4.5rem] shrink-0 self-stretch min-h-16">
                  <Image
                    src={surface.src}
                    alt={surface.label}
                    fill
                    className="object-cover object-top"
                    sizes="72px"
                  />
                </div>
                <div className="min-w-0 py-2 pr-2.5">
                  <p
                    className="text-[10px] font-bold tabular-nums"
                    style={{ color: brand.tertiary }}
                  >
                    {String(i + 1).padStart(2, "0")} · {surface.title}
                  </p>
                  <p
                    className="mt-0.5 text-[12px] font-medium leading-snug"
                    style={{ color: brand.body }}
                  >
                    {surface.body}
                  </p>
                </div>
              </div>
              <figcaption className="border-t border-black/5 px-2.5 py-2 text-[11px] font-medium leading-snug text-zinc-600">
                {surface.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>

      {/* Desktop cards */}
      <ol className="mx-auto mt-12 hidden max-w-5xl gap-4 px-6 pb-16 sm:grid sm:grid-cols-3 md:pb-20">
        {auditFixSurfaces.map((surface, i) => (
          <li
            key={surface.title}
            className="overflow-hidden rounded-2xl border bg-white text-left"
            style={{ borderColor: `${brand.ink}14` }}
          >
            <ProductShotFigure
              caption={surface.caption}
              mediaClassName="aspect-16/10"
            >
              <Image
                src={surface.src}
                alt={surface.label}
                fill
                className="object-cover object-top"
                sizes="33vw"
              />
            </ProductShotFigure>
            <div className="p-5">
              <span
                className="text-xs font-bold tabular-nums"
                style={{ color: brand.tertiary }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-1.5 text-lg font-bold tracking-tight text-zinc-900">
                {surface.title}
              </h3>
              <p
                className="mt-2 text-sm font-medium leading-relaxed"
                style={{ color: brand.body }}
              >
                {surface.body}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <p
        className="mx-auto max-w-3xl px-4 pb-8 text-center text-[13px] font-medium leading-relaxed sm:px-6 sm:pb-16 sm:text-base"
        style={{ color: brand.body }}
      >
        The ZippServ engagement started from an August diagnostic. Later tracking
        is in the{" "}
        <Link
          href="/case-studies/zippserv"
          className="underline decoration-[#025864]/40 underline-offset-2 hover:decoration-[#025864]"
        >
          ZippServ AI visibility case study
        </Link>
        : 60.4% mention rate and 49.1% owned-domain citations across 629 captured
        answers. The 6.6× lift from that August diagnostic is directional, because
        the August audit used a different sample.
      </p>
    </section>
  );
}
