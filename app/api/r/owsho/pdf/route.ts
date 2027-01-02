import { createElement, type ReactElement } from "react";
import { NextResponse } from "next/server";
import {
  renderToBuffer,
  type DocumentProps,
} from "@react-pdf/renderer";

import { OwshoBriefPdf } from "@/components/pages/r/owsho/OwshoBriefPdf";
import { registerReportPdfFonts } from "@/lib/audits/pdf/register-fonts";

export async function GET() {
  try {
    registerReportPdfFonts();

    const document = createElement(
      OwshoBriefPdf,
    ) as unknown as ReactElement<DocumentProps>;

    const buffer = await renderToBuffer(document);
    const bytes = new Uint8Array(buffer);
    const filename = "dodox-private-brief-owsho.pdf";

    return new NextResponse(bytes, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "private, no-store",
        "Content-Length": String(bytes.byteLength),
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  } catch (error) {
    console.error("[owsho-pdf]", error);
    return NextResponse.json(
      { error: "Failed to generate PDF" },
      { status: 500 },
    );
  }
}
