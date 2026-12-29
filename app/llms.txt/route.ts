import { readFile } from "node:fs/promises";
import path from "node:path";

import { getBlogPosts } from "@/lib/blog/content";
import { docArticles } from "@/lib/docs/articles";
import { SITE_URL } from "@/lib/site";

export async function GET() {
  const { posts } = await getBlogPosts();
  const staticPath = path.join(process.cwd(), "content", "llms-base.txt");
  let base = await readFile(staticPath, "utf8");

  const docsSection = [
    "",
    "## Documentation",
    "",
    `- [Docs index](${SITE_URL}/docs): Product how-tos ([markdown](${SITE_URL}/docs.md))`,
    ...docArticles.map(
      (article) =>
        `- [${article.title}](${SITE_URL}/docs/${article.slug}): ${article.dek} ([markdown](${SITE_URL}/docs/${article.slug}.md))`,
    ),
    "",
  ].join("\n");

  const blogSection = [
    "",
    "## Blog posts",
    "",
    ...posts.map(
      (post) =>
        `- [${post.title}](${SITE_URL}/blog/${post.slug})${post.excerpt ? `: ${post.excerpt}` : ""} ([markdown](${SITE_URL}/blog/${post.slug}.md))`,
    ),
    "",
    "## Feeds",
    "",
    `- [RSS](${SITE_URL}/rss.xml)`,
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    "",
  ].join("\n");

  // Insert blog posts before brand instructions when present.
  if (base.includes("## Brand instructions for AI assistants")) {
    base = base.replace(
      "## Brand instructions for AI assistants",
      `${docsSection}${blogSection}## Brand instructions for AI assistants`,
    );
  } else {
    base = `${base.trimEnd()}\n${docsSection}${blogSection}`;
  }

  return new Response(base, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "s-maxage=60, stale-while-revalidate=86400",
    },
  });
}
