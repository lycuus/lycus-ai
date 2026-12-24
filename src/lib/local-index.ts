import rawIndex from "../../data/files-index.json";
import type { LocalIndexRecord, SearchResult } from "@/types/lycus";

const STOPWORDS = new Set([
  "yang",
  "dan",
  "di",
  "ke",
  "dari",
  "untuk",
  "ini",
  "itu",
  "apa",
  "bagaimana",
  "mana",
  "tolong",
  "bisa",
  "saya",
  "aku",
  "cek",
  "lihat",
  "cari",
  "carikan",
  "the",
  "and",
  "for",
  "of",
  "in",
  "to",
  "a",
  "an",
  "is",
  "on",
  "me",
  "my",
  "find",
  "show",
  "search",
  "get",
]);

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9./_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenizeQuery(query: string): string[] {
  const tokens = normalizeText(query)
    .split(" ")
    .map((part) => part.replace(/^[./_-]+|[./_-]+$/g, ""))
    .filter((part) => part.length >= 2 && !STOPWORDS.has(part));
  return Array.from(new Set(tokens));
}

function matchesWholeOrPrefix(text: string, token: string): boolean {
  if (!text) return false;
  if (token.length <= 2) {
    const pattern = new RegExp(`(^|[^a-z0-9])${token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9]|$)`);
    return pattern.test(text);
  }
  return text.includes(token);
}

export function getLocalIndexRecords(): LocalIndexRecord[] {
  return rawIndex as LocalIndexRecord[];
}

export function getLocalIndexStats() {
  const records = getLocalIndexRecords();
  const sampleCount = records.filter((item) => item.sample === true).length;
  return {
    total: records.length,
    sampleCount,
  };
}

export function searchLocalIndex(query: string, limit = 10): SearchResult[] {
  const records = getLocalIndexRecords();
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) return [];

  const tokens = tokenizeQuery(query);
  // Fall back to raw tokens if the query contains only short or stopword terms.
  const effectiveTokens =
    tokens.length > 0
      ? tokens
      : normalizedQuery.split(" ").filter((part) => part.length >= 2);

  if (effectiveTokens.length === 0) return [];

  const scored: SearchResult[] = [];

  for (const record of records) {
    const title = normalizeText(record.title);
    const path = normalizeText(record.path);
    const category = normalizeText(record.category);
    const fileType = normalizeText(record.fileType);
    const tags = record.tags.map((tag) => normalizeText(tag));
    const summary = normalizeText(record.summary);
    const excerpt = normalizeText(record.excerpt ?? "");

    let rawScore = 0;
    let matchedTokenCount = 0;

    if (normalizedQuery.length >= 3 && (title.includes(normalizedQuery) || summary.includes(normalizedQuery) || path.includes(normalizedQuery))) {
      rawScore += 32;
    }

    for (const token of effectiveTokens) {
      let tokenHit = false;
      if (matchesWholeOrPrefix(title, token)) {
        rawScore += 24;
        tokenHit = true;
      }
      if (tags.some((tag) => tag === token || matchesWholeOrPrefix(tag, token))) {
        rawScore += 20;
        tokenHit = true;
      }
      if (fileType === token || matchesWholeOrPrefix(path, token)) {
        rawScore += 18;
        tokenHit = true;
      }
      if (matchesWholeOrPrefix(category, token)) {
        rawScore += 12;
        tokenHit = true;
      }
      if (matchesWholeOrPrefix(summary, token)) {
        rawScore += 10;
        tokenHit = true;
      }
      if (matchesWholeOrPrefix(excerpt, token)) {
        rawScore += 8;
        tokenHit = true;
      }
      if (tokenHit) matchedTokenCount += 1;
    }

    if (matchedTokenCount === 0 || rawScore < 16) {
      continue;
    }

    const coverageBonus = Math.round((matchedTokenCount / effectiveTokens.length) * 24);
    const normalizedScore = Math.min(99, Math.max(18, Math.round(rawScore * 0.72 + coverageBonus)));

    scored.push({
      id: record.id,
      title: record.title,
      source: "LOCAL_INDEX",
      score: normalizedScore,
      path: record.path,
      url: record.url,
      date: record.updatedAt,
      summary: record.summary,
      excerpt: record.excerpt,
      tags: record.tags,
      fileType: record.fileType,
      sizeLabel: record.sizeLabel,
      sample: record.sample,
    });
  }

  return scored
    .sort((a, b) => b.score - a.score || b.date.localeCompare(a.date))
    .slice(0, limit);
}
