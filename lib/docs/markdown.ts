import {
  docArticles,
  docSections,
  getDocArticle,
} from "@/lib/docs/articles";
import type { DocArticle, DocBlock } from "@/lib/docs/types";
import { SITE_URL } from "@/lib/site";

function blockToMarkdown(block: DocBlock): string {
  switch (block.type) {
    case "p":
      return block.text;
    case "h2":
      return `## ${block.text}`;
    case "h3":
      return `### ${block.text}`;
    case "ul":
      return block.items.map((item) => `- ${item}`).join("\n");
    case "ol":
      return block.items.map((item, index) => `${index + 1}. ${item}`).join("\n");
    case "image":
      return `![${block.alt}](${SITE_URL}${block.src})\n\n${block.caption}`;
    case "callout":
      return `> **${block.title}.** ${block.text}`;
    default:
      return "";
  }
}

export function articleToMarkdown(article: DocArticle): string {
  const section = docSections.find((item) => item.id === article.section);

  return [
    `# ${article.title}`,
    "",
    `> ${article.dek}`,
    "",
    `- Canonical: ${SITE_URL}/docs/${article.slug}`,
    `- Section: ${section?.title ?? article.section}`,
    `- Updated: ${article.updatedAt}`,
    "",
    article.body.map(blockToMarkdown).join("\n\n"),
    "",
  ].join("\n");
}

export function docsIndexToMarkdown(): string {
  const lines = [
    "# Dodox documentation",
    "",
    "> How to set up a workspace, track ChatGPT and Google AI Overview, and read mentions, sources, and alerts.",
    "",
    `- Canonical: ${SITE_URL}/docs`,
    "",
  ];

  for (const section of docSections) {
    lines.push(`## ${section.title}`, "");
    for (const article of docArticles.filter((item) => item.section === section.id)) {
      lines.push(
        `- [${article.title}](${SITE_URL}/docs/${article.slug}): ${article.dek} ([markdown](${SITE_URL}/docs/${article.slug}.md))`,
      );
    }
    lines.push("");
  }

  return lines.join("\n");
}

export function markdownForDocSlug(slug: string): string | null {
  const article = getDocArticle(slug);
  return article ? articleToMarkdown(article) : null;
}
