import { LlmsTxtCta } from "@/components/pages/tools/llms-txt/LlmsTxtCta";
import { LlmsTxtEvidence } from "@/components/pages/tools/llms-txt/LlmsTxtEvidence";
import { LlmsTxtFaq } from "@/components/pages/tools/llms-txt/LlmsTxtFaq";
import { LlmsTxtFormat } from "@/components/pages/tools/llms-txt/LlmsTxtFormat";
import { LlmsTxtHero } from "@/components/pages/tools/llms-txt/LlmsTxtHero";
import { LlmsTxtHowTo } from "@/components/pages/tools/llms-txt/LlmsTxtHowTo";

export default function Loading() {
  return (
    <main className="bg-[#f6f7f4]">
      <LlmsTxtHero defaultDomain="" />
      <LlmsTxtHowTo />
      <LlmsTxtFormat />
      <LlmsTxtEvidence />
      <LlmsTxtFaq />
      <LlmsTxtCta />
    </main>
  );
}
