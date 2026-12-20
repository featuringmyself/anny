import ComparePage from "@/components/pages/compare/ComparePage";
import { profoundCompare } from "@/components/pages/compare/data/profound";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: profoundCompare.slug,
  title: profoundCompare.title,
  description: profoundCompare.description,
});

export default function CompareProfoundPage() {
  return <ComparePage content={profoundCompare} />;
}
