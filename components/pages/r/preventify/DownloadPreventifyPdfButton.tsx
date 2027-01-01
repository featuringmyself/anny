"use client";

import { useState } from "react";
import { Check, Download, Loader2 } from "lucide-react";

import { captureProspectEvent } from "../capture";

const SLUG = "preventify";
const BRAND = "SugarCARE Clinics (Preventify)";
const PDF_HREF = "/api/r/preventify/pdf";
const PDF_FILENAME = "dodox-private-brief-sugarcare-preventify.pdf";

type Status = "idle" | "pending" | "done" | "error";

export default function DownloadPreventifyPdfButton() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleDownload() {
    if (status === "pending") return;
    setStatus("pending");

    captureProspectEvent("prospect_report_pdf_clicked", {
      slug: SLUG,
      brand: BRAND,
    });

    try {
      const res = await fetch(PDF_HREF);
      if (!res.ok) {
        throw new Error(`PDF request failed (${res.status})`);
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = PDF_FILENAME;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);

      captureProspectEvent("prospect_report_pdf_succeeded", {
        slug: SLUG,
        brand: BRAND,
      });
      setStatus("done");
      window.setTimeout(() => setStatus("idle"), 2200);
    } catch (err) {
      console.error(err);
      captureProspectEvent("prospect_report_pdf_failed", {
        slug: SLUG,
        brand: BRAND,
        message: err instanceof Error ? err.message : "unknown",
      });
      setStatus("error");
      window.setTimeout(() => setStatus("idle"), 3000);
    }
  }

  const label =
    status === "pending"
      ? "Preparing PDF"
      : status === "done"
        ? "Saved"
        : status === "error"
          ? "Try again"
          : "Download as PDF";

  return (
    <div className="relative inline-flex">
      <button
        type="button"
        onClick={handleDownload}
        disabled={status === "pending"}
        aria-busy={status === "pending"}
        aria-label={status === "idle" ? "Download as PDF" : label}
        className={`inline-flex h-9 items-center justify-center gap-2 rounded-full border px-3.5 text-sm font-medium transition focus-visible:ring-2 focus-visible:ring-[#225864]/35 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF8] focus-visible:outline-none disabled:cursor-wait ${
          status === "error"
            ? "border-red-600 bg-red-600 text-white"
            : status === "done"
              ? "border-[#11333c] bg-[#11333c] text-white"
              : "border-[#225864]/25 bg-white text-[#225864] hover:border-[#225864]/40 hover:bg-[#225864]/[0.04]"
        }`}
      >
        {status === "pending" ? (
          <Loader2 className="size-3.5 animate-spin" strokeWidth={1.5} aria-hidden />
        ) : status === "done" ? (
          <Check className="size-3.5" strokeWidth={1.75} aria-hidden />
        ) : (
          <Download className="size-3.5" strokeWidth={1.5} aria-hidden />
        )}
        {label}
      </button>
      {status === "error" ? (
        <p
          role="alert"
          className="absolute top-full right-0 mt-1.5 text-[11px] whitespace-nowrap text-red-600"
        >
          Couldn’t generate. Try again.
        </p>
      ) : null}
    </div>
  );
}
