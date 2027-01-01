import { portableTextToMarkdown } from "../lib/blog/portable-text-markdown.ts";

const markdown = portableTextToMarkdown(
  [
    {
      _type: "block",
      style: "normal",
      markDefs: [
        {
          _key: "zippserv",
          _type: "link",
          href: "https://www.dodoxhq.com/case-studies/zippserv",
        },
      ],
      children: [
        { text: "See the ", marks: [] },
        { text: "ZippServ AI visibility case study", marks: ["zippserv"] },
        { text: ".", marks: [] },
      ],
    },
  ],
  "https://www.dodoxhq.com",
);

const expected =
  "See the [ZippServ AI visibility case study](https://www.dodoxhq.com/case-studies/zippserv).";

if (markdown !== expected) {
  console.error("Markdown link was dropped.");
  console.error("Expected:", expected);
  console.error("Received:", markdown);
  process.exit(1);
}

console.log("portableTextToMarkdown keeps internal links.");
