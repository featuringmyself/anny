import JsonLd from "@/components/JsonLd";
import AgencyPartnerPage from "@/components/pages/agencies/partner/AgencyPartnerPage";
import { pageMetadata, webpageJsonLd } from "@/lib/seo";

const PATH = "/agencies";
const title = "Agency Partner Program | Sell AI Visibility Retainers with Dodox";
const description =
  "Dodox gives SEO, PR, and B2B growth agencies 3 free co branded client pitch briefs every month, plus wholesale execution and DodoxHq monitoring at ₹35,000 to ₹50,000/mo per client.";

export const metadata = pageMetadata({
  path: PATH,
  title,
  description,
});

export default function AgenciesPage() {
  return (
    <>
      <JsonLd data={webpageJsonLd({ path: PATH, title, description })} />
      <AgencyPartnerPage />
    </>
  );
}
