import { RegisterCtaLink } from "@/components/register-cta-link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function TrackForFreeButton({
  source,
  className,
}: {
  source: string;
  className?: string;
}) {
  return (
    <Button
      size="lg"
      className={cn("bg-[#2462ff] px-4 hover:bg-[#2462ff]/90", className)}
      render={<RegisterCtaLink source={source} plan="AI Monitoring" />}
    >
      Track for free
    </Button>
  );
}
