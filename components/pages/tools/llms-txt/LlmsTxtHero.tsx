import { Eyebrow } from "@/components/pages/shared/eyebrow";
import { PageBreadcrumbs } from "@/components/pages/shared/PageBreadcrumbs";
import { LlmsTxtForm } from "@/components/pages/tools/llms-txt/LlmsTxtForm";
import {
  LLMS_TXT_DATE_MODIFIED,
  LLMS_TXT_DEFINITION,
  LLMS_TXT_UPDATED_LABEL,
} from "@/components/pages/tools/llms-txt/seo";

export function LlmsTxtHero({
  defaultDomain,
  compact = false,
}: {
  defaultDomain: string;
  compact?: boolean;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-zinc-200/80">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[#f6f7f4]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute top-[-20%] right-[-10%] h-100 w-120 rounded-full bg-[#c5f247]/18 blur-[140px]" />
        <div className="absolute bottom-[-25%] left-[-12%] h-90 w-110 rounded-full bg-[#b6e4f6]/22 blur-[150px]" />
      </div>

      <div
        className={`relative mx-auto max-w-3xl px-6 ${
          compact ? "py-12 md:py-14" : "pt-16 pb-16 md:pt-24 md:pb-20"
        }`}
      >
        <PageBreadcrumbs
          className="mb-6"
          items={[
            { name: "Home", href: "/" },
            { name: "Tools", href: "/tools" },
            { name: "llms.txt generator" },
          ]}
        />
        <Eyebrow className="text-sm font-medium">
          Free tool for marketing, SEO, and docs teams
        </Eyebrow>
        <h1
          className={`mt-3 font-medium tracking-tight text-balance text-zinc-900 ${
            compact
              ? "text-3xl md:text-4xl"
              : "text-4xl sm:text-5xl md:text-6xl"
          }`}
        >
          {compact ? "Generate llms.txt for another site" : "Free llms.txt generator"}
        </h1>
        {!compact ? (
          <>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600 text-balance sm:text-lg">
              {LLMS_TXT_DEFINITION}
            </p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-zinc-500 text-balance">
              Enter a domain and the generator reads your sitemap and key pages,
              then builds an editable llms.txt you can download as .txt or .md.
            </p>
          </>
        ) : (
          <p className="mt-2 text-sm text-zinc-500">
            Run another domain or regenerate the current one.
          </p>
        )}

        <div className="mt-8">
          <LlmsTxtForm defaultDomain={defaultDomain} />
        </div>

        {!compact ? (
          <p className="mt-6 text-xs text-zinc-400">
            <time dateTime={LLMS_TXT_DATE_MODIFIED}>{LLMS_TXT_UPDATED_LABEL}</time>
            {" · "}Built and maintained by the Dodox GEO team
          </p>
        ) : null}
      </div>
    </section>
  );
}
