import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import DocBody from "@/components/pages/docs/DocBody";
import JsonLd from "@/components/JsonLd";
import {
  docSections,
  getAdjacentDocs,
  getDocArticle,
  getDocSlugs,
} from "@/lib/docs/articles";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  pageMetadata,
  webpageJsonLd,
} from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getDocSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getDocArticle(slug);

  if (!article) {
    return {};
  }

  const path = `/docs/${article.slug}`;

  return {
    ...pageMetadata({
      path,
      title: `${article.title} · Dodox Docs`,
      description: article.dek,
    }),
    alternates: {
      canonical: absoluteUrl(path),
      types: {
        "text/markdown": absoluteUrl(`${path}.md`),
      },
    },
  };
}

export default async function DocArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getDocArticle(slug);

  if (!article) {
    notFound();
  }

  const path = `/docs/${article.slug}`;
  const title = `${article.title} · Dodox Docs`;
  const section = docSections.find((item) => item.id === article.section);
  const { previous, next } = getAdjacentDocs(article.slug);

  return (
    <>
      <JsonLd
        data={webpageJsonLd({
          path,
          title,
          description: article.dek,
          dateModified: "2026-12-30",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Docs", path: "/docs" },
          { name: article.title, path },
        ])}
      />
      <p className="text-sm font-medium tracking-wide text-[#025864]">
        {section?.title ?? "Docs"}
      </p>
      <h1 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance text-[#025864] sm:text-4xl">
        {article.title}
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#2a3f44]">
        {article.dek}
      </p>
      <p className="mt-3 text-xs text-zinc-400">Updated {article.updatedAt}</p>
      <div className="mt-8 max-w-2xl">
        <DocBody blocks={article.body} />
      </div>
      <nav
        aria-label="Adjacent docs"
        className="mt-12 flex max-w-2xl flex-col gap-3 border-t border-zinc-100 pt-6 sm:flex-row sm:justify-between"
      >
        {previous ? (
          <Link
            href={`/docs/${previous.slug}`}
            className="text-sm text-[#025864] hover:underline"
          >
            ← {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/docs/${next.slug}`}
            className="text-sm text-[#025864] hover:underline sm:text-right"
          >
            {next.title} →
          </Link>
        ) : null}
      </nav>
    </>
  );
}
