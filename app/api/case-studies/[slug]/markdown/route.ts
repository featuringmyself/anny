import { getCaseStudyBySlug } from "@/components/pages/case-studies/data";
import { caseStudyToMarkdown } from "@/lib/case-studies/markdown";

type RouteProps = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: Request, { params }: RouteProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study?.seo?.index) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(caseStudyToMarkdown(study), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "s-maxage=60, stale-while-revalidate=86400",
    },
  });
}
