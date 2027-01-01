import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";

import { getCaseStudyBySlug } from "@/components/pages/case-studies/data";

export const alt =
  "ZippServ AI visibility case study: 6.6× directional lift, 60.4% mention rate, 49.1% owned-domain citations";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadLogo() {
  const bytes = await readFile(join(process.cwd(), "public/logo.png"));
  return `data:image/png;base64,${bytes.toString("base64")}`;
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study?.seo?.index) {
    notFound();
  }

  const logoSrc = await loadLogo();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "#f6f7f4",
          color: "#025864",
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          <img
            src={logoSrc}
            width={40}
            height={40}
            alt=""
            style={{ objectFit: "contain" }}
          />
          Dodox case study
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 22, fontWeight: 600, color: "#5c6b73" }}>
            ZippServ · real estate sales mandates
          </div>
          <div
            style={{
              fontSize: 52,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
              maxWidth: 1000,
            }}
          >
            AI visibility for the business ZippServ runs today
          </div>
          <div style={{ display: "flex", gap: 28, fontSize: 28, fontWeight: 700 }}>
            <span>6.6× directional lift</span>
            <span>60.4% mentioned</span>
            <span>49.1% cited zippserv.com</span>
          </div>
        </div>

        <div style={{ fontSize: 22, color: "#5c6b73" }}>
          629 captured answers · 28 Oct–16 Dec 2026 · dodoxhq.com/case-studies/zippserv
        </div>
      </div>
    ),
    { ...size },
  );
}
