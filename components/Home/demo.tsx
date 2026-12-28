import Image from "next/image";

import { cn } from "@/lib/utils";

import dashboardPreview from "@/public/home/dashboard-preview.webp";

// Masking rather than overlaying a gradient dissolves the panel's own borders
// too, and the eased stops avoid the visible midpoint of a two-stop ramp.
const bottomFadeMask = `linear-gradient(to bottom, ${[
  [0, 1],
  [52, 1],
  [58, 0.97],
  [64, 0.92],
  [70, 0.84],
  [76, 0.72],
  [82, 0.57],
  [87, 0.42],
  [91, 0.28],
  [95, 0.15],
  [98, 0.06],
  [100, 0],
]
  .map(([stop, alpha]) => `rgba(0, 0, 0, ${alpha}) ${stop}%`)
  .join(", ")})`;

type DemoProps = {
  variant?: "full" | "embed";
};

export default function Demo({ variant = "full" }: DemoProps) {
  const isEmbed = variant === "embed";

  return (
    <section
      aria-labelledby="product-demo-heading"
      className={cn(
        "mx-auto w-full",
        isEmbed
          ? "max-w-none px-0 pb-0"
          : "mt-0 max-w-[1200px] px-4 pb-10 md:pb-6 lg:pb-4",
      )}
    >
      <h2 id="product-demo-heading" className="sr-only">
        Product dashboard preview
      </h2>
      <figure
        className={cn(
          "overflow-hidden bg-white",
          isEmbed
            ? "rounded-none border-0"
            : "rounded-t-xl border border-b-0 border-zinc-200",
        )}
        style={
          isEmbed
            ? undefined
            : { maskImage: bottomFadeMask, WebkitMaskImage: bottomFadeMask }
        }
      >
        <Image
          src={dashboardPreview}
          alt="Dodox overview dashboard showing a 47.5% visibility score, brand rankings against competitors, top cited sources, and source mix by type"
          width={dashboardPreview.width}
          height={dashboardPreview.height}
          className="h-auto w-full"
          sizes={isEmbed ? "50vw" : "(max-width: 1232px) 100vw, 1200px"}
          placeholder="blur"
          priority={!isEmbed}
        />
      </figure>
    </section>
  );
}
