import Link from "next/link";

import JsonLd from "@/components/JsonLd";
import {
  articlesInSection,
  docSections,
  legacyDocHashes,
} from "@/lib/docs/articles";
import { absoluteUrl, pageMetadata, webpageJsonLd } from "@/lib/seo";

const title = "Docs · Dodox";
const description =
  "Dodox documentation for setting up a workspace, tracking ChatGPT and Google AI Overview, and reading mentions, sources, alerts, and billing.";

export const metadata = {
  ...pageMetadata({
    path: "/docs",
    title,
    description,
  }),
  alternates: {
    canonical: absoluteUrl("/docs"),
    types: {
      "text/markdown": absoluteUrl("/docs.md"),
    },
  },
};

export default function DocsPage() {
  return (
    <>
      <JsonLd
        data={webpageJsonLd({
          path: "/docs",
          title,
          description,
          dateModified: "2026-12-30",
        })}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){var map=${JSON.stringify(legacyDocHashes)};var hash=location.hash.replace(/^#/,"");if(map[hash])location.replace("/docs/"+map[hash]);})();`,
        }}
      />
      <p className="text-sm font-medium tracking-wide text-[#025864]">Docs</p>
      <h1 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance text-[#025864] sm:text-4xl">
        Dodox documentation
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#2a3f44]">
        Set up a workspace, track ChatGPT and Google AI Overview, and read the
        mentions, citations, and alerts that follow. Each guide matches the
        current product app.
      </p>

      <div className="mt-10 flex flex-col gap-10">
        {docSections.map((section) => (
          <section key={section.id} aria-labelledby={`docs-${section.id}`}>
            <h2
              id={`docs-${section.id}`}
              className="text-sm font-semibold tracking-wide text-zinc-400 uppercase"
            >
              {section.title}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {articlesInSection(section.id).map((article) => (
                <li key={article.slug}>
                  <Link
                    href={`/docs/${article.slug}`}
                    className="block h-full rounded-xl border border-zinc-200 px-4 py-4 hover:border-[#025864]/40 hover:bg-[#f7f3ec]"
                  >
                    <p className="font-medium text-zinc-900">{article.title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
                      {article.dek}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
