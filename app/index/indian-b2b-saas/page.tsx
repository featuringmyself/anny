import JsonLd from "@/components/JsonLd";
import IndianB2bSaasIndex from "@/components/pages/index/indian-b2b-saas/IndianB2bSaasIndex";
import { getIndianB2bSaasIndex } from "@/data/indexes";
import { pageMetadata, webpageJsonLd } from "@/lib/seo";

const PATH = "/index/indian-b2b-saas";
const title = "Indian B2B SaaS AI Visibility Index | Dodox";
const description =
  "Public leaderboard of how Indian B2B SaaS brands appear across ChatGPT, Bing, and Perplexity buyer prompts. Q1 2027 live benchmark coming soon.";

export const metadata = pageMetadata({
  path: PATH,
  title,
  description,
});

export default function IndianB2bSaasIndexPage() {
  const index = getIndianB2bSaasIndex();

  return (
    <>
      <JsonLd data={webpageJsonLd({ path: PATH, title, description })} />
      <IndianB2bSaasIndex index={index} />
    </>
  );
}
