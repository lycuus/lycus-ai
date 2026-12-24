import { getServerEnv } from "@/lib/env";
import { getSafeExternalUrl } from "@/lib/safe-url";
import type { ConnectorState, SearchResult } from "@/types/lycus";

interface GitHubRepoItem {
  id: number;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  updated_at: string;
  topics?: string[];
  stargazers_count?: number;
}

interface GitHubCodeItem {
  name: string;
  path: string;
  html_url: string;
  repository?: {
    full_name?: string;
    pushed_at?: string;
  };
  text_matches?: Array<{ fragment?: string }>;
}

export interface ConnectorSearchOutput {
  results: SearchResult[];
  state: ConnectorState;
  warning?: string;
}

<<<<<<< Updated upstream
export function getGitHubConnectorState(tokenOverride?: string): ConnectorState {
  const { githubToken, githubDefaultRepo } = getServerEnv();
  const activeToken = (tokenOverride ?? "").trim() || githubToken;
  if (!activeToken) {
    return {
      configured: false,
      status: "NEEDS_KEY",
      message: "Set GITHUB_TOKEN di server (atau mode lokal Access & Tokens).",
=======
export function getGitHubConnectorState(): ConnectorState {
  const { githubToken, githubDefaultRepo } = getServerEnv();
  if (!githubToken) {
    return {
      configured: false,
      status: "NEEDS_KEY",
      message: "Set GITHUB_TOKEN di environment server untuk pencarian repo & dokumen GitHub.",
>>>>>>> Stashed changes
    };
  }
  return {
    configured: true,
    status: "ACTIVE",
    message: githubDefaultRepo
      ? `Terhubung ke repo ${githubDefaultRepo}.`
<<<<<<< Updated upstream
      : tokenOverride?.trim()
        ? "Token lokal perangkat aktif."
        : "Token GitHub aktif di server.",
  };
}

export async function searchGitHub(
  query: string,
  limit = 6,
  tokenOverride?: string,
): Promise<ConnectorSearchOutput> {
  const env = getServerEnv();
  const activeToken = (tokenOverride ?? "").trim() || env.githubToken;
  if (!activeToken) {
=======
      : "Token GitHub terdeteksi di server.",
  };
}

export async function searchGitHub(query: string, limit = 6): Promise<ConnectorSearchOutput> {
  const env = getServerEnv();
  if (!env.githubToken) {
>>>>>>> Stashed changes
    return {
      results: [],
      state: getGitHubConnectorState(),
      warning: "GITHUB_TOKEN belum dikonfigurasi. Sumber GITHUB dilewati.",
    };
  }

  const headers: Record<string, string> = {
    Accept: "application/vnd.github.text-match+json",
<<<<<<< Updated upstream
    Authorization: `Bearer ${activeToken}`,
=======
    Authorization: `Bearer ${env.githubToken}`,
>>>>>>> Stashed changes
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "ai-lycus-mansesi",
  };

  try {
    const repoScoped = Boolean(env.githubDefaultRepo);
    const searchEndpoint = repoScoped
      ? `https://api.github.com/search/code?q=${encodeURIComponent(`${query} repo:${env.githubDefaultRepo}`)}&per_page=${Math.min(limit, 10)}`
      : `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=updated&per_page=${Math.min(limit, 10)}`;

    const response = await fetch(searchEndpoint, {
      headers,
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });

    if (!response.ok) {
      const statusMsg =
        response.status === 401
          ? "GITHUB_TOKEN tidak valid atau kedaluwarsa (401)."
          : response.status === 403 || response.status === 429
            ? "Batas rate limit GitHub API tercapai sementara."
            : `GitHub API mengembalikan status ${response.status}.`;
      return {
        results: [],
        state: { configured: true, status: "ERROR", message: statusMsg },
        warning: statusMsg,
      };
    }

    const payload = (await response.json()) as { items?: unknown[] };
    const items = Array.isArray(payload.items) ? payload.items : [];

    const results: SearchResult[] = [];
    if (repoScoped) {
      for (let i = 0; i < items.length; i += 1) {
        const item = items[i] as GitHubCodeItem;
        const safeUrl = getSafeExternalUrl(item.html_url);
        const repoName = item.repository?.full_name ?? env.githubDefaultRepo;
        const fragment = item.text_matches?.[0]?.fragment?.replace(/\s+/g, " ").trim() ?? "";
        const extension = item.name.includes(".") ? item.name.split(".").pop()?.toUpperCase() : "CODE";
        results.push({
          id: `gh-code-${i}-${item.path}`,
          title: item.name,
          source: "GITHUB",
          score: Math.max(55, 92 - i * 6),
          path: `${repoName}/${item.path}`,
          url: safeUrl,
          date: item.repository?.pushed_at ? item.repository.pushed_at.slice(0, 10) : new Date().toISOString().slice(0, 10),
          summary: fragment || `Berkas ${item.path} di repositori ${repoName}.`,
          excerpt: fragment || undefined,
          tags: ["github", "code", (extension ?? "file").toLowerCase()],
          fileType: extension,
        });
      }
    } else {
      for (let i = 0; i < items.length; i += 1) {
        const item = items[i] as GitHubRepoItem;
        const safeUrl = getSafeExternalUrl(item.html_url);
        const tags = ["github", "repo"];
        if (item.language) tags.push(item.language.toLowerCase());
        if (Array.isArray(item.topics)) {
          tags.push(...item.topics.slice(0, 3).map((topic) => topic.toLowerCase()));
        }
        results.push({
          id: `gh-repo-${item.id}`,
          title: item.full_name,
          source: "GITHUB",
          score: Math.max(55, 90 - i * 6),
          path: `github.com/${item.full_name}`,
          url: safeUrl,
          date: item.updated_at ? item.updated_at.slice(0, 10) : new Date().toISOString().slice(0, 10),
          summary: item.description?.trim() || `Repositori GitHub ${item.full_name}.`,
          tags: Array.from(new Set(tags)),
          fileType: item.language ? item.language.toUpperCase() : "REPO",
        });
      }
    }

    return {
      results: results.slice(0, limit),
      state: {
        configured: true,
        status: "ACTIVE",
        message: `Ditemukan ${results.length} hasil dari GitHub API.`,
        itemCount: results.length,
      },
    };
  } catch (error) {
    const message = error instanceof Error && error.name === "TimeoutError"
      ? "Permintaan ke GitHub API melebihi batas waktu."
      : "Gagal menghubungi GitHub API dari server.";
    return {
      results: [],
      state: { configured: true, status: "ERROR", message },
      warning: message,
    };
  }
}
