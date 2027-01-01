import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ProspectReportView from "@/components/pages/r/ProspectReportView";
import {
  getProspectReportBySlug,
  getProspectReportSlugs,
} from "@/components/pages/r/data";
import { SITE_NAME } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getProspectReportSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const report = getProspectReportBySlug(slug);

  if (!report) {
    return {
      title: `Brief · ${SITE_NAME}`,
      robots: { index: false, follow: false },
    };
  }

  return {
    title: report.metaTitle,
    description: report.metaDescription,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function ProspectReportPage({ params }: PageProps) {
  const { slug } = await params;
  const report = getProspectReportBySlug(slug);

  if (!report) {
    notFound();
  }

  return <ProspectReportView report={report} />;
}
