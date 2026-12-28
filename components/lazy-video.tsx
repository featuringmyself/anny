"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type LazyVideoProps = {
  src: string;
  poster: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
};

/**
 * Poster image (with alt) is what the server renders and crawlers read.
 * The video file is only fetched once the element nears the viewport, and is
 * never fetched for reduced-motion or Save-Data visitors.
 */
export default function LazyVideo({
  src,
  poster,
  alt,
  sizes,
  className,
}: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      connection?.saveData
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.getAttribute("src")) video.src = src;
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return (
    <>
      <Image
        src={poster}
        alt={alt}
        fill
        sizes={sizes}
        className={cn("object-cover", className)}
      />
      <video
        ref={videoRef}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
          playing ? "opacity-100" : "opacity-0",
          className,
        )}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        onPlaying={() => setPlaying(true)}
      />
    </>
  );
}
