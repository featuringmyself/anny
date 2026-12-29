/** Build a responsive iframe src for Loom, YouTube, Google Drive, or a direct embed URL. */
export function toProspectVideoEmbedSrc(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, "");

    if (host === "loom.com" || host === "www.loom.com") {
      const shareMatch = parsed.pathname.match(/^\/share\/([^/]+)/);
      if (shareMatch?.[1]) {
        return `https://www.loom.com/embed/${shareMatch[1]}`;
      }
      const embedMatch = parsed.pathname.match(/^\/embed\/([^/]+)/);
      if (embedMatch?.[1]) {
        return `https://www.loom.com/embed/${embedMatch[1]}`;
      }
    }

    if (
      host === "youtu.be" ||
      host === "youtube.com" ||
      host === "m.youtube.com"
    ) {
      let id: string | null = null;
      if (host === "youtu.be") {
        id = parsed.pathname.replace(/^\//, "").split("/")[0] || null;
      } else if (parsed.pathname.startsWith("/embed/")) {
        id = parsed.pathname.split("/")[2] || null;
      } else {
        id = parsed.searchParams.get("v");
      }
      return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
    }

    if (host === "drive.google.com") {
      const fileMatch = parsed.pathname.match(/^\/file\/d\/([^/]+)/);
      if (fileMatch?.[1]) {
        return `https://drive.google.com/file/d/${fileMatch[1]}/preview`;
      }
    }

    // Already an embeddable URL (native player page, Vimeo embed, etc.).
    return trimmed;
  } catch {
    return null;
  }
}
