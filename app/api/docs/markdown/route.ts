import { docsIndexToMarkdown } from "@/lib/docs/markdown";

export async function GET() {
  return new Response(docsIndexToMarkdown(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
