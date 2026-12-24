import type { Metadata } from "next";
import { notFound } from "next/navigation";

import JsonLd from "@/components/JsonLd";
import CaseStudyView from "@/components/pages/case-studies/CaseStudyView";
import {
  getCaseStudyBySlug,
  getCaseStudySlugs,
} from "@/components/pages/case-studies/data";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  pageMetadata,
  webpageJsonLd,
} from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return {
      title: `Case study - ${SITE_NAME}`,
      robots: {
        index: false,
        follow: false,
        googleBot: { index: false, follow: false },
      },
    };
  }

  if (study.seo?.index) {
    return pageMetadata({
      path: `/case-studies/${study.slug}`,
      title: study.seo.title,
      description: study.seo.description,
      robots: { index: true, follow: true },
    });
  }

  return {
    title: `${study.company} case study - ${SITE_NAME}`,
    description: study.dek,
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
      },
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const path = `/case-studies/${study.slug}`;
  const title = study.seo?.title ?? `${study.company} case study - ${SITE_NAME}`;
  const description = study.seo?.description ?? study.dek;

  return (
    <main>
      {study.seo?.index ? (
        <>
          <JsonLd
            data={webpageJsonLd({
              path,
              title,
              description,
            })}
          />
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "Article",
              "@id": `${absoluteUrl(path)}#article`,
              headline: study.title,
              description,
              dateModified: "2026-12-24",
              inLanguage: "en",
              mainEntityOfPage: absoluteUrl(path),
              url: absoluteUrl(path),
              author: { "@id": `${SITE_URL}#organization` },
              publisher: { "@id": `${SITE_URL}#organization` },
              about: {
                "@type": "Organization",
                name: study.company,
                ...(study.website ? { url: study.website } : {}),
              },
            }}
          />
          <JsonLd
            data={breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: study.company, path },
            ])}
          />
        </>
      ) : null}
      <CaseStudyView study={study} />
    </main>
  );
}
