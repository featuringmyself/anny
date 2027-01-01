import AgencyPartnerAudience from "./AgencyPartnerAudience";
import AgencyPartnerEconomics from "./AgencyPartnerEconomics";
import AgencyPartnerExecution from "./AgencyPartnerExecution";
import AgencyPartnerFooterCta from "./AgencyPartnerFooterCta";
import AgencyPartnerHero from "./AgencyPartnerHero";
import AgencyPartnerPitch from "./AgencyPartnerPitch";
import AgencyPartnerTracking from "./AgencyPartnerTracking";

export default function AgencyPartnerPage() {
  return (
    <main className="flex flex-col gap-3 px-3 pb-3 sm:gap-4 sm:px-4 sm:pb-4">
      <AgencyPartnerTracking />
      <AgencyPartnerHero />
      <AgencyPartnerAudience />
      <AgencyPartnerEconomics />
      <AgencyPartnerPitch />
      <AgencyPartnerExecution />
      <AgencyPartnerFooterCta />
    </main>
  );
}
