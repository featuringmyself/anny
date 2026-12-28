import JsonLd from "@/components/JsonLd";
import AiModeCta from "@/components/pages/features/ai-mode/AiModeCta";
import AiModeDiffer from "@/components/pages/features/ai-mode/AiModeDiffer";
import AiModeDualPanel from "@/components/pages/features/ai-mode/AiModeDualPanel";
import AiModeFaq, { faqs } from "@/components/pages/features/ai-mode/AiModeFaq";
import AiModeGapActions from "@/components/pages/features/ai-mode/AiModeGapActions";
import AiModeHero from "@/components/pages/features/ai-mode/AiModeHero";
import AiModeTracks from "@/components/pages/features/ai-mode/AiModeTracks";
import AiModeWorkedExample from "@/components/pages/features/ai-mode/AiModeWorkedExample";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  pageMetadata,
  webpageJsonLd,
} from "@/lib/seo";
import { SITE_SCREENSHOT_URL } from "@/lib/site";

const title = "Google AI Mode Tracker: AI Mode vs AI Overviews · Dodox";
const description =
  "Run the same buyer query on Google AI Mode and AI Overviews. Dodox shows whether you're named, where you sit in the answer, which pages get cited, and where one surface names you and the other doesn't.";
const imageAlt =
  "Dodox Google AI Mode tracker comparing brand presence, position, and citations in AI Mode and AI Overviews";

export const metadata = pageMetadata({
  path: "/features/ai-mode",
  title,
  description,
  image: SITE_SCREENSHOT_URL,
  imageAlt,
});

function withoutContext<T extends { "@context"?: string }>(node: T) {
  const rest = { ...node };
  delete rest["@context"];
  return rest;
}

export default function AiModeFeaturePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            withoutContext(
              webpageJsonLd({
                path: "/features/ai-mode",
                title,
                description,
                image: SITE_SCREENSHOT_URL,
                imageAlt,
              }),
            ),
            withoutContext(
              breadcrumbJsonLd([
                { name: "Home", path: "/" },
                { name: "Google AI Mode tracker", path: "/features/ai-mode" },
              ]),
            ),
            withoutContext(faqJsonLd(faqs)),
          ],
        }}
      />
      <AiModeHero />
      <AiModeDualPanel />
      <AiModeTracks />
      <AiModeDiffer />
      <AiModeWorkedExample />
      <AiModeGapActions />
      <AiModeFaq />
      <AiModeCta />
    </>
  );
}
