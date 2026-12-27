import type { Metadata } from "next";

import JsonLd from "@/components/JsonLd";
import { LlmsTxtCta } from "@/components/pages/tools/llms-txt/LlmsTxtCta";
import { LlmsTxtEvidence } from "@/components/pages/tools/llms-txt/LlmsTxtEvidence";
import { LlmsTxtFaq } from "@/components/pages/tools/llms-txt/LlmsTxtFaq";
import { LlmsTxtFormat } from "@/components/pages/tools/llms-txt/LlmsTxtFormat";
import { LlmsTxtGenerator } from "@/components/pages/tools/llms-txt/LlmsTxtGenerator";
import { LlmsTxtHero } from "@/components/pages/tools/llms-txt/LlmsTxtHero";
import { LlmsTxtHowTo } from "@/components/pages/tools/llms-txt/LlmsTxtHowTo";
import {
  LLMS_TXT_DESCRIPTION,
  LLMS_TXT_PATH,
  LLMS_TXT_TITLE,
  llmsTxtJsonLd,
} from "@/components/pages/tools/llms-txt/seo";
import { parseDomainParam } from "@/lib/domain-input";
import { pageMetadata } from "@/lib/seo";

type SearchParams = Promise<{ domain?: string | string[] }>;

type LlmsTxtGeneratorPageProps = {
  searchParams: SearchParams;
};

export async function generateMetadata({
  searchParams,
}: LlmsTxtGeneratorPageProps): Promise<Metadata> {
  const domain = parseDomainParam((await searchParams).domain);

  return pageMetadata({
    path: LLMS_TXT_PATH,
    title: LLMS_TXT_TITLE,
    description: LLMS_TXT_DESCRIPTION,
    robots: domain
      ? { index: false, follow: true }
      : { index: true, follow: true },
  });
}

export default async function LlmsTxtGeneratorPage({
  searchParams,
}: LlmsTxtGeneratorPageProps) {
  const domain = parseDomainParam((await searchParams).domain);

  return (
    <main className="bg-[#f6f7f4]">
      <JsonLd data={llmsTxtJsonLd()} />

      <LlmsTxtHero defaultDomain={domain} compact={Boolean(domain)} />

      {domain ? <LlmsTxtGenerator key={domain} domain={domain} /> : null}

      {domain ? (
        <LlmsTxtCta />
      ) : (
        <>
          <LlmsTxtHowTo />
          <LlmsTxtFormat />
          <LlmsTxtEvidence />
          <LlmsTxtFaq />
          <LlmsTxtCta />
        </>
      )}
    </main>
  );
}
