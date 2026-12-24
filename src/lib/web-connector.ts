import { getServerEnv } from "@/lib/env";
import { getSafeExternalUrl } from "@/lib/safe-url";
import type { ConnectorState, SearchResult } from "@/types/lycus";
import type { ConnectorSearchOutput } from "@/lib/github-connector";

<<<<<<< Updated upstream
export function getWebConnectorState(keyOverride?: string): ConnectorState {
  const { searchApiKey, searchProvider } = getServerEnv();
  const activeKey = (keyOverride ?? "").trim() || searchApiKey;
  if (!activeKey) {
    return {
      configured: false,
      status: "NEEDS_KEY",
      message: `Set SEARCH_API_KEY di server (provider: ${searchProvider}).`,
=======
export function getWebConnectorState(): ConnectorState {
  const { searchApiKey, searchProvider } = getServerEnv();
  if (!searchApiKey) {
    return {
      configured: false,
      status: "NEEDS_KEY",
      message: `Set SEARCH_API_KEY di environment server (provider: ${searchProvider}).`,
>>>>>>> Stashed changes
    };
  }
  return {
    configured: true,
    status: "ACTIVE",
<<<<<<< Updated upstream
    message: keyOverride?.trim()
      ? `Key lokal perangkat aktif (provider: ${searchProvider}).`
      : `Provider ${searchProvider} aktif di server.`,
=======
    message: `Provider ${searchProvider} aktif di server.`,
>>>>>>> Stashed changes
  };
}

function hostFromUrl(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "web";
  }
}

<<<<<<< Updated upstream
export async function searchWeb(
  query: string,
  limit = 6,
  keyOverride?: string,
): Promise<ConnectorSearchOutput> {
  const env = getServerEnv();
  const activeKey = (keyOverride ?? "").trim() || env.searchApiKey;
  if (!activeKey) {
=======
export async function searchWeb(query: string, limit = 6): Promise<ConnectorSearchOutput> {
  const env = getServerEnv();
  if (!env.searchApiKey) {
>>>>>>> Stashed changes
    return {
      results: [],
      state: getWebConnectorState(),
      warning: "SEARCH_API_KEY belum dikonfigurasi. Sumber WEB dilewati.",
    };
  }

  try {
    if (env.searchProvider === "serper") {
      const response = await fetch("https://google.serper.dev/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
<<<<<<< Updated upstream
          "X-API-KEY": activeKey,
=======
          "X-API-KEY": env.searchApiKey,
>>>>>>> Stashed changes
        },
        body: JSON.stringify({ q: query, num: Math.min(limit, 10) }),
        signal: AbortSignal.timeout(10000),
        cache: "no-store",
      });
      if (!response.ok) {
        const message = `Serper API mengembalikan status ${response.status}.`;
        return { results: [], state: { configured: true, status: "ERROR", message }, warning: message };
      }
      const data = (await response.json()) as {
        organic?: Array<{ title?: string; link?: string; snippet?: string; date?: string }>;
      };
      const items = Array.isArray(data.organic) ? data.organic : [];
      const results = items
        .map((item, idx): SearchResult | null => {
          const url = getSafeExternalUrl(item.link);
          if (!url || !item.title) return null;
          const host = hostFromUrl(url);
          return {
            id: `web-serper-${idx}`,
            title: item.title,
            source: "WEB",
            score: Math.max(52, 89 - idx * 6),
            path: url,
            url,
            date: item.date?.slice(0, 10) || new Date().toISOString().slice(0, 10),
            summary: item.snippet?.trim() || `Hasil pencarian web dari ${host}.`,
            tags: ["web", host],
            fileType: "WEB",
          };
        })
        .filter((item): item is SearchResult => item !== null)
        .slice(0, limit);

      return {
        results,
        state: { configured: true, status: "ACTIVE", message: `Provider serper mengembalikan ${results.length} hasil.`, itemCount: results.length },
      };
    }

    if (env.searchProvider === "brave") {
      const endpoint = `https://api.search.brave.com/res/v1/web/search?q=${encodeURIComponent(query)}&count=${Math.min(limit, 10)}`;
      const response = await fetch(endpoint, {
        headers: {
          Accept: "application/json",
<<<<<<< Updated upstream
          "X-Subscription-Token": activeKey,
=======
          "X-Subscription-Token": env.searchApiKey,
>>>>>>> Stashed changes
        },
        signal: AbortSignal.timeout(10000),
        cache: "no-store",
      });
      if (!response.ok) {
        const message = `Brave Search API mengembalikan status ${response.status}.`;
        return { results: [], state: { configured: true, status: "ERROR", message }, warning: message };
      }
      const data = (await response.json()) as {
        web?: { results?: Array<{ title?: string; url?: string; description?: string; age?: string }> };
      };
      const items = Array.isArray(data.web?.results) ? data.web.results : [];
      const results = items
        .map((item, idx): SearchResult | null => {
          const url = getSafeExternalUrl(item.url);
          if (!url || !item.title) return null;
          const host = hostFromUrl(url);
          return {
            id: `web-brave-${idx}`,
            title: item.title,
            source: "WEB",
            score: Math.max(52, 89 - idx * 6),
            path: url,
            url,
            date: new Date().toISOString().slice(0, 10),
            summary: item.description?.trim() || `Hasil pencarian web dari ${host}.`,
            tags: ["web", host],
            fileType: "WEB",
          };
        })
        .filter((item): item is SearchResult => item !== null)
        .slice(0, limit);

      return {
        results,
        state: { configured: true, status: "ACTIVE", message: `Provider brave mengembalikan ${results.length} hasil.`, itemCount: results.length },
      };
    }

    // Default provider: Tavily
    const response = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
<<<<<<< Updated upstream
        api_key: activeKey,
=======
        api_key: env.searchApiKey,
>>>>>>> Stashed changes
        query,
        max_results: Math.min(limit, 10),
        include_answer: false,
      }),
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });
    if (!response.ok) {
      const message = `Tavily API mengembalikan status ${response.status}.`;
      return { results: [], state: { configured: true, status: "ERROR", message }, warning: message };
    }
    const data = (await response.json()) as {
      results?: Array<{ title?: string; url?: string; content?: string; score?: number; published_date?: string }>;
    };
    const items = Array.isArray(data.results) ? data.results : [];
    const results = items
      .map((item, idx): SearchResult | null => {
        const url = getSafeExternalUrl(item.url);
        if (!url || !item.title) return null;
        const host = hostFromUrl(url);
        const computedScore =
          typeof item.score === "number" && Number.isFinite(item.score)
            ? Math.min(99, Math.max(40, Math.round(item.score * 100)))
            : Math.max(52, 89 - idx * 6);
        return {
          id: `web-tavily-${idx}`,
          title: item.title,
          source: "WEB",
          score: computedScore,
          path: url,
          url,
          date: item.published_date?.slice(0, 10) || new Date().toISOString().slice(0, 10),
          summary: item.content?.trim().slice(0, 320) || `Hasil pencarian web dari ${host}.`,
          tags: ["web", host],
          fileType: "WEB",
        };
      })
      .filter((item): item is SearchResult => item !== null)
      .slice(0, limit);

    return {
      results,
      state: { configured: true, status: "ACTIVE", message: `Provider tavily mengembalikan ${results.length} hasil.`, itemCount: results.length },
    };
  } catch (error) {
    const message = error instanceof Error && error.name === "TimeoutError"
      ? "Permintaan ke Search API melebihi batas waktu."
      : "Gagal menghubungi penyedia pencarian web.";
    return {
      results: [],
      state: { configured: true, status: "ERROR", message },
      warning: message,
    };
  }
}
