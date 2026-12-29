import type { CaseStudy } from "@/components/pages/case-studies/types";
import { FOUNDER_AUTHOR } from "@/lib/authors";
import { SITE_URL } from "@/lib/site";

function paragraphs(items: string[] | undefined) {
  return (items ?? []).join("\n\n");
}

export function caseStudyToMarkdown(study: CaseStudy): string {
  const path = `/case-studies/${study.slug}`;
  const lines = [
    `# ${study.title}`,
    "",
    `> ${study.dek}`,
    "",
    `- Canonical: ${SITE_URL}${path}`,
    `- Company: ${study.company}`,
    study.website ? `- Website: ${study.website}` : null,
    `- Author: ${FOUNDER_AUTHOR.name}`,
    study.datePublished ? `- Published: ${study.datePublished}` : null,
    study.dateModified ? `- Updated: ${study.dateModified}` : null,
    "",
    paragraphs(study.intro),
    "",
    study.trackingNote ?? "",
    "",
    `## ${study.challenge.heading}`,
    "",
    paragraphs(study.challenge.body),
    "",
    `## ${study.approach.heading}`,
    "",
    paragraphs(study.approach.intro),
    "",
    ...study.approach.steps.flatMap((step) => [
      `### ${step.title}`,
      "",
      step.body,
      "",
      ...(step.bullets ?? []).map((item) => `- ${item}`),
      "",
    ]),
    `## ${study.results.heading}`,
    "",
    paragraphs(study.results.intro),
    "",
    ...study.results.metrics.map(
      (metric) =>
        `- ${metric.value} ${metric.label}${metric.detail ? `: ${metric.detail}` : ""}`,
    ),
    "",
    ...(study.sections ?? []).flatMap((section) => [
      `## ${section.heading}`,
      "",
      paragraphs(section.body),
      "",
    ]),
    `## ${study.closing.heading}`,
    "",
    paragraphs(study.closing.body),
    "",
    study.methodology
      ? `## ${study.methodology.heading}\n\n${paragraphs(study.methodology.body)}`
      : "",
    "",
    "---",
    "",
    `Published on Dodox. Site: ${SITE_URL}`,
  ];

  return lines.filter((line) => line !== null).join("\n");
}
