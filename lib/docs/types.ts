export type DocBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; text: string };

export type DocSectionId =
  | "get-started"
  | "tracking"
  | "workspace"
  | "concepts";

export type DocArticle = {
  slug: string;
  title: string;
  dek: string;
  section: DocSectionId;
  updatedAt: string;
  body: DocBlock[];
};

export type DocSection = {
  id: DocSectionId;
  title: string;
};
