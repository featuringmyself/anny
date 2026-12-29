import { RegisterCtaLink } from "@/components/register-cta-link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function StartTrackingButton({
  source,
  className,
}: {
  source: string;
  className?: string;
}) {
  return (
    <Button
      size="lg"
      className={cn("bg-[#10A37F] px-4 hover:bg-[#10A37F]/90", className)}
      render={<RegisterCtaLink source={source} plan="AI Monitoring" />}
    >
      Start Tracking for free
    </Button>
  );
}
