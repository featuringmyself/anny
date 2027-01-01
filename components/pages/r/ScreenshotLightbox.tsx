"use client";

import Image from "next/image";
import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

import type { ScreenshotAsset } from "./types";

type ScreenshotLightboxProps = {
  shot: ScreenshotAsset;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
};

export default function ScreenshotLightbox({
  shot,
  className,
  imageClassName,
  priority = false,
}: ScreenshotLightboxProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <figure
        className={cn(
          "min-w-0 overflow-hidden rounded-xl border border-[#225864]/12 bg-white",
          className,
        )}
      >
        <DialogTrigger
          className={cn(
            "group relative block w-full cursor-zoom-in text-left outline-none focus-visible:ring-2 focus-visible:ring-[#225864]/35 focus-visible:ring-offset-2",
          )}
        >
          <Image
            src={shot.src}
            alt={shot.alt}
            width={1440}
            height={1000}
            priority={priority}
            className={cn(
              "h-auto w-full object-cover object-top transition duration-300 group-hover:opacity-95",
              imageClassName,
            )}
            sizes="(max-width: 768px) 100vw, 720px"
          />
          <span className="pointer-events-none absolute right-3 bottom-3 rounded-md bg-[#11333c]/85 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/90 opacity-0 transition group-hover:opacity-100">
            Click to expand
          </span>
        </DialogTrigger>
        {shot.caption ? (
          <figcaption className="border-t border-[#225864]/10 px-4 py-2.5 text-xs leading-snug text-[#5c6b73]">
            {shot.caption}
          </figcaption>
        ) : null}
      </figure>

      <DialogContent
        className="max-h-[92vh] w-[min(1100px,calc(100%-1.5rem))] max-w-none overflow-auto p-3 sm:p-4"
        showCloseButton
      >
        <DialogHeader className="sr-only">
          <DialogTitle>Screenshot</DialogTitle>
          <DialogDescription>{shot.alt}</DialogDescription>
        </DialogHeader>
        <Image
          src={shot.src}
          alt={shot.alt}
          width={2880}
          height={2000}
          className="h-auto w-full rounded-lg"
          sizes="100vw"
        />
      </DialogContent>
    </Dialog>
  );
}
