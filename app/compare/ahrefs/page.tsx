import ComparePage from "@/components/pages/compare/ComparePage";
import { ahrefsCompare } from "@/components/pages/compare/data/ahrefs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: ahrefsCompare.slug,
  title: ahrefsCompare.title,
  description: ahrefsCompare.description,
});

export default function CompareAhrefsPage() {
  return <ComparePage content={ahrefsCompare} />;
}
