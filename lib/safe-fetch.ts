import "server-only";

export type Probe = {
  url: string;
  ok: boolean;
  status: number;
  contentType: string;
  body: string;
  html: boolean;
};

export type ProbeOptions = {
  userAgent: string;
  tag: string;
  accept?: string;
  timeoutMs?: number;
  maxRedirects?: number;
};

const DEFAULT_ACCEPT =
  "text/html, text/plain, text/markdown, application/xml, */*";
export const HTML_ACCEPT =
  "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8";

const DEFAULT_TIMEOUT_MS = 8_000;
const DEFAULT_MAX_REDIRECTS = 4;

export function isBlockedHost(hostname: string) {
  const host = hostname.toLowerCase();
  if (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal")
  ) {
    return true;
  }
  return /^\d{1,3}(?:\.\d{1,3}){3}$/.test(host);
}

export function looksLikeHtml(contentType: string, body: string) {
  const ct = contentType.toLowerCase();
  if (ct.includes("text/html") || ct.includes("application/xhtml")) return true;
  const head = body.slice(0, 240).trim().toLowerCase();
  return head.startsWith("<!doctype") || head.startsWith("<html");
}

export async function readLimited(response: Response, maxBytes: number) {
  const reader = response.body?.getReader();
  if (!reader) {
    const text = await response.text();
    return text.slice(0, maxBytes);
  }

  const chunks: Uint8Array[] = [];
  let received = 0;

  while (received < maxBytes) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value) continue;
    chunks.push(value);
    received += value.byteLength;
  }

  try {
    await reader.cancel();
  } catch {
    // ignore
  }

  const merged = new Uint8Array(Math.min(received, maxBytes));
  let offset = 0;
  for (const chunk of chunks) {
    const slice = chunk.subarray(0, merged.length - offset);
    merged.set(slice, offset);
    offset += slice.length;
    if (offset >= merged.length) break;
  }

  return new TextDecoder("utf-8", { fatal: false }).decode(merged);
}

export async function probe(
  url: string,
  maxBytes: number,
  {
    userAgent,
    tag,
    accept = DEFAULT_ACCEPT,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    maxRedirects = DEFAULT_MAX_REDIRECTS,
  }: ProbeOptions,
): Promise<Probe> {
  const empty: Probe = {
    url,
    ok: false,
    status: 0,
    contentType: "",
    body: "",
    html: false,
  };

  try {
    let current = url;

    for (let hop = 0; hop <= maxRedirects; hop++) {
      const response = await fetch(current, {
        method: "GET",
        redirect: "manual",
        headers: {
          Accept: accept,
          "User-Agent": userAgent,
        },
        cache: "force-cache",
        signal: AbortSignal.timeout(timeoutMs),
        next: {
          revalidate: 3600,
          tags: [tag],
        },
      });

      if ([301, 302, 303, 307, 308].includes(response.status)) {
        const location = response.headers.get("location");
        if (!location || hop === maxRedirects) {
          return { ...empty, url: current, status: response.status };
        }

        const nextUrl = new URL(location, current);
        if (nextUrl.protocol !== "https:" && nextUrl.protocol !== "http:") {
          return { ...empty, url: current, status: response.status };
        }
        if (isBlockedHost(nextUrl.hostname)) {
          return { ...empty, url: current, status: response.status };
        }
        current = nextUrl.toString();
        continue;
      }

      const contentType = response.headers.get("content-type") ?? "";
      const body = await readLimited(response, maxBytes);
      const html = looksLikeHtml(contentType, body);
      const ok = response.ok && body.trim().length > 0;

      return {
        url: current,
        ok,
        status: response.status,
        contentType,
        body,
        html,
      };
    }
  } catch {
    return empty;
  }

  return empty;
}

export function isRealDocument(probeResult: Probe, kind: "text" | "xml") {
  if (!probeResult.ok || probeResult.html) return false;
  if (kind === "xml") {
    return (
      /<urlset|<sitemapindex/i.test(probeResult.body) ||
      probeResult.contentType.toLowerCase().includes("xml")
    );
  }
  return probeResult.body.trim().length >= 20;
}
