import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ProductShotFigureProps = {
  caption: string;
  children: ReactNode;
  className?: string;
  mediaClassName?: string;
  captionClassName?: string;
  style?: CSSProperties;
};

export default function ProductShotFigure({
  caption,
  children,
  className,
  mediaClassName,
  captionClassName,
  style,
}: ProductShotFigureProps) {
  return (
    <figure className={cn("overflow-hidden", className)} style={style}>
      <div className={cn("relative", mediaClassName)}>{children}</div>
      <figcaption
        className={cn(
          "border-t border-black/5 px-3 py-2.5 text-left text-xs font-medium leading-snug text-zinc-600 sm:px-4 sm:text-sm",
          captionClassName,
        )}
      >
        {caption}
      </figcaption>
    </figure>
  );
}
