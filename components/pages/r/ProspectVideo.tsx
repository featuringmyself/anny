import { toProspectVideoEmbedSrc } from "@/lib/r/video-embed";

import type { ProspectReport } from "./types";

type ProspectVideoProps = {
  report: ProspectReport;
};

export default function ProspectVideo({ report }: ProspectVideoProps) {
  if (!report.videoEmbedUrl) return null;

  const embedSrc = toProspectVideoEmbedSrc(report.videoEmbedUrl);
  if (!embedSrc) return null;

  const caption =
    report.videoCaption ??
    "90 to 120 second walkthrough of this AI visibility brief";

  return (
    <section aria-labelledby="walkthrough-heading" className="border-b border-[#225864]/12">
      <div className="px-6 py-10 md:px-12 md:py-14">
        <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
          Block 2
        </p>
        <h2
          id="walkthrough-heading"
          className="max-w-2xl text-2xl font-medium tracking-tight text-[#11333c] md:text-3xl"
        >
          90 to 120 second walkthrough
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5c6b73]">
          {caption}
        </p>
        <div className="mt-8 overflow-hidden rounded-xl border border-[#225864]/12 bg-[#0c252c] shadow-sm">
          <div className="relative aspect-video w-full">
            <iframe
              src={embedSrc}
              title={caption}
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
