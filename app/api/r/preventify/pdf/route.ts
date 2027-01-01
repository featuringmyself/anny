import { createElement, type ReactElement } from "react";
import { NextResponse } from "next/server";
import {
  renderToBuffer,
  type DocumentProps,
} from "@react-pdf/renderer";

import { PreventifyBriefPdf } from "@/components/pages/r/preventify/PreventifyBriefPdf";
import { registerReportPdfFonts } from "@/lib/audits/pdf/register-fonts";

export async function GET() {
  try {
    registerReportPdfFonts();

    const document = createElement(
      PreventifyBriefPdf,
    ) as unknown as ReactElement<DocumentProps>;

    const buffer = await renderToBuffer(document);
    const bytes = new Uint8Array(buffer);
    const filename = "dodox-private-brief-sugarcare-preventify.pdf";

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
    console.error("[preventify-pdf]", error);
    return NextResponse.json(
      { error: "Failed to generate PDF" },
      { status: 500 },
    );
  }
}
