import Image from "next/image";

import type { DocBlock } from "@/lib/docs/types";

export default function DocBody({ blocks }: { blocks: DocBlock[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "p":
            return (
              <p
                key={index}
                className="text-[15px] leading-relaxed text-[#2a3f44]"
              >
                {block.text}
              </p>
            );
          case "h2":
            return (
              <h2
                key={index}
                className="pt-4 text-xl font-semibold tracking-tight text-[#025864]"
              >
                {block.text}
              </h2>
            );
          case "h3":
            return (
              <h3
                key={index}
                className="pt-2 text-base font-semibold tracking-tight text-zinc-900"
              >
                {block.text}
              </h3>
            );
          case "ul":
            return (
              <ul
                key={index}
                className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[#2a3f44]"
              >
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol
                key={index}
                className="list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-[#2a3f44]"
              >
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            );
          case "image":
            return (
              <figure
                key={index}
                className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50"
              >
                <Image
                  src={block.src}
                  alt={block.alt}
                  width={block.width}
                  height={block.height}
                  className="h-auto w-full"
                  sizes="(min-width: 1024px) 52rem, 100vw"
                />
                <figcaption className="border-t border-zinc-100 bg-white px-4 py-2.5 text-sm leading-relaxed text-zinc-500">
                  {block.caption}
                </figcaption>
              </figure>
            );
          case "callout":
            return (
              <aside
                key={index}
                className="rounded-xl border border-[#025864]/15 bg-[#f7f3ec] px-4 py-3"
              >
                <p className="text-xs font-semibold tracking-wide text-[#025864] uppercase">
                  {block.title}
                </p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#2a3f44]">
                  {block.text}
                </p>
              </aside>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
