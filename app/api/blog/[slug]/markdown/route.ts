import { getBlogPost } from "@/lib/blog/content";
import { portableTextToMarkdown } from "@/lib/blog/portable-text-markdown";
import { SITE_URL } from "@/lib/site";

type RouteProps = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: Request, { params }: RouteProps) {
  const { slug } = await params;
  const { post } = await getBlogPost(slug, false);

  if (!post) {
    return new Response("Not found", { status: 404 });
  }

  const lines = [
    `# ${post.title}`,
    "",
    `> ${post.excerpt || ""}`,
    "",
    `- Canonical: ${SITE_URL}/blog/${post.slug}`,
    `- Published: ${post.publishedAt || ""}`,
    `- Updated: ${post.updatedAt || post.publishedAt || ""}`,
    post.author?.name ? `- Author: ${post.author.name}` : null,
    post.categories?.[0]?.title
      ? `- Category: ${post.categories[0].title}`
      : null,
    "",
    portableTextToMarkdown(post.body, SITE_URL),
    "",
    "---",
    "",
    "Published on Dodox, AI search visibility monitoring for marketing teams.",
    `Site: ${SITE_URL}`,
  ]
    .filter((line) => line !== null)
    .join("\n");

  return new Response(lines, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "s-maxage=60, stale-while-revalidate=86400",
    },
  });
}
