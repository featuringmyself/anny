type PortableSpan = {
  text?: string;
  marks?: string[];
};

type PortableMarkDef = {
  _key?: string;
  _type?: string;
  href?: string;
};

type PortableBlock = {
  _type?: string;
  style?: string;
  listItem?: string;
  children?: PortableSpan[];
  markDefs?: PortableMarkDef[];
  caption?: string;
  alt?: string;
};

function renderSpans(block: PortableBlock): string {
  const defs = new Map(
    (block.markDefs ?? [])
      .filter((def) => def._key)
      .map((def) => [def._key as string, def]),
  );

  return (block.children ?? [])
    .map((child) => {
      let text = child.text || "";
      for (const mark of child.marks ?? []) {
        const def = defs.get(mark);
        if (def?._type === "link" && def.href) {
          text = `[${text}](${def.href})`;
        }
      }
      return text;
    })
    .join("");
}

export function portableTextToMarkdown(body: unknown, siteUrl: string): string {
  if (!Array.isArray(body)) return "";

  return body
    .map((block) => {
      if (!block || typeof block !== "object") return "";
      const typed = block as PortableBlock;

      if (typed._type === "image") {
        return `![${typed.alt || typed.caption || "Image"}](${siteUrl})`;
      }

      const text = renderSpans(typed);

      if (typed.listItem === "bullet") return `- ${text}`;
      if (typed.listItem === "number") return `1. ${text}`;
      if (typed.style === "h2") return `## ${text}`;
      if (typed.style === "h3") return `### ${text}`;
      if (typed.style === "blockquote") return `> ${text}`;
      return text;
    })
    .filter(Boolean)
    .join("\n\n");
}
