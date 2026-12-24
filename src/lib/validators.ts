import type { ChatAttachment, SearchResult, SearchSource } from "@/types/lycus";

const VALID_SOURCES: ReadonlySet<string> = new Set([
  "ALL",
  "LOCAL_INDEX",
  "GITHUB",
  "WEB",
]);

export function parseSearchSource(raw: unknown): SearchSource {
  if (typeof raw === "string") {
    const upper = raw.trim().toUpperCase();
    if (VALID_SOURCES.has(upper)) {
      return upper as SearchSource;
    }
  }
  return "ALL";
}

export function parseQuery(raw: unknown, maxLength = 300): string {
  if (typeof raw !== "string") return "";
  return raw.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

export function parseLimit(raw: unknown, fallback = 10): number {
  const num = typeof raw === "number" ? raw : Number(raw);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(25, Math.max(1, Math.round(num)));
}

export function parseSearchResultsContext(raw: unknown): SearchResult[] {
  if (!Array.isArray(raw)) return [];
  const results: SearchResult[] = [];
  for (const item of raw.slice(0, 20)) {
    if (!item || typeof item !== "object") continue;
    const record = item as Record<string, unknown>;
    const source = parseSearchSource(record.source);
    if (source === "ALL") continue;
    const title = typeof record.title === "string" ? record.title.slice(0, 200) : "";
    const path = typeof record.path === "string" ? record.path.slice(0, 500) : "";
    if (!title || !path) continue;
    results.push({
      id: typeof record.id === "string" ? record.id.slice(0, 120) : `ctx-${results.length + 1}`,
      title,
      source,
      score: typeof record.score === "number" && Number.isFinite(record.score) ? Math.max(0, Math.min(100, Math.round(record.score))) : 0,
      path,
      url: typeof record.url === "string" ? record.url.slice(0, 1000) : null,
      date: typeof record.date === "string" ? record.date.slice(0, 40) : "",
      summary: typeof record.summary === "string" ? record.summary.slice(0, 1000) : "",
      excerpt: typeof record.excerpt === "string" ? record.excerpt.slice(0, 1200) : undefined,
      tags: Array.isArray(record.tags)
        ? record.tags.filter((tag): tag is string => typeof tag === "string").slice(0, 10)
        : [],
      fileType: typeof record.fileType === "string" ? record.fileType.slice(0, 20) : undefined,
      sizeLabel: typeof record.sizeLabel === "string" ? record.sizeLabel.slice(0, 40) : undefined,
      sample: record.sample === true,
    });
  }
  return results;
}

export function parseAttachment(raw: unknown): ChatAttachment | null {
  if (!raw || typeof raw !== "object") return null;
  const record = raw as Record<string, unknown>;
  const name = typeof record.name === "string" ? record.name.trim().slice(0, 160) : "";
  if (!name) return null;
  const type = typeof record.type === "string" ? record.type.slice(0, 120) : "application/octet-stream";
  const size = typeof record.size === "number" && Number.isFinite(record.size) && record.size >= 0 ? Math.round(record.size) : 0;
  // Cap attached text so chat requests stay bounded on serverless limits.
  const textContent =
    typeof record.textContent === "string"
      ? record.textContent.replace(/\u0000/g, "").slice(0, 6000).trim()
      : undefined;
  return { name, type, size, textContent };
}
