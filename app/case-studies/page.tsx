import Link from "next/link";

import JsonLd from "@/components/JsonLd";
import { PageBreadcrumbs } from "@/components/pages/shared/PageBreadcrumbs";
import { getIndexableCaseStudies } from "@/components/pages/case-studies/data";
import {
  breadcrumbJsonLd,
  pageMetadata,
  webpageJsonLd,
} from "@/lib/seo";

const title = "Case studies · Dodox";
const description =
  "Published Dodox case studies. The public proof is the ZippServ AI visibility case study.";
const DATE = "2026-12-29";

export const metadata = pageMetadata({
  path: "/case-studies",
  title,
  description,
});

export default function CaseStudiesIndexPage() {
  const studies = getIndexableCaseStudies();

  return (
    <main className="flex flex-col gap-3 px-3 py-3 pb-3 sm:gap-4 sm:px-4 sm:pb-4">
      <JsonLd
        data={webpageJsonLd({
          path: "/case-studies",
          title,
          description,
          datePublished: DATE,
          dateModified: DATE,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Case studies", path: "/case-studies" },
        ])}
      />

      <section className="w-full rounded-2xl bg-white px-6 py-12 sm:px-10 sm:py-14">
        <PageBreadcrumbs
          className="mb-8"
          items={[{ name: "Home", href: "/" }, { name: "Case studies" }]}
        />
        <h1 className="max-w-2xl text-[2rem] font-semibold tracking-tight text-balance sm:text-4xl">
          Case studies
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-zinc-600 sm:text-base">
          One public study is published. It covers a completed measurement, with
          the dates, sample, and methodology limit on the page.
        </p>

        <ul className="mt-10 max-w-2xl space-y-6">
          {studies.map((study) => (
            <li key={study.slug} className="border-t border-zinc-200 pt-6">
              <p className="text-sm font-medium text-[#2462ff]">
                {study.category}
              </p>
              <h2 className="mt-2 text-2xl font-medium tracking-tight text-zinc-900">
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="underline decoration-[#2462ff]/35 underline-offset-4 hover:decoration-[#2462ff]"
                >
                  {study.seo?.title ?? study.title}
                </Link>
              </h2>
              <p className="mt-3 text-[15px] leading-7 text-zinc-600">
                {study.dek}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
