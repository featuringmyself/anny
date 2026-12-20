import ComparePage from "@/components/pages/compare/ComparePage";
import { semrushCompare } from "@/components/pages/compare/data/semrush";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: semrushCompare.slug,
  title: semrushCompare.title,
  description: semrushCompare.description,
});

export default function CompareSemrushPage() {
  return <ComparePage content={semrushCompare} />;
}
