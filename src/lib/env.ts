export type WebSearchProvider = "tavily" | "serper" | "brave";

export interface ServerEnv {
  geminiApiKey: string;
  geminiModel: string;
  githubToken: string;
  githubDefaultRepo: string;
  searchApiKey: string;
  searchProvider: WebSearchProvider;
}

<<<<<<< Updated upstream
export interface ResolvedTokens extends ServerEnv {
  sources: {
    gemini: "SERVER_ENV" | "CLIENT_OVERRIDE" | "NONE";
    github: "SERVER_ENV" | "CLIENT_OVERRIDE" | "NONE";
    search: "SERVER_ENV" | "CLIENT_OVERRIDE" | "NONE";
  };
}

=======
>>>>>>> Stashed changes
function normalizeProvider(raw: string | undefined): WebSearchProvider {
  const value = (raw ?? "tavily").trim().toLowerCase();
  if (value === "serper" || value === "brave" || value === "tavily") {
    return value;
  }
  return "tavily";
}

<<<<<<< Updated upstream
function cleanHeaderSecret(value: string | null): string {
  if (!value) return "";
  return value.trim().slice(0, 400);
}

=======
>>>>>>> Stashed changes
export function getServerEnv(): ServerEnv {
  return {
    geminiApiKey: (process.env.GEMINI_API_KEY ?? "").trim(),
    geminiModel: (process.env.GEMINI_MODEL ?? "gemini-2.5-flash").trim() || "gemini-2.5-flash",
    githubToken: (process.env.GITHUB_TOKEN ?? "").trim(),
    githubDefaultRepo: (process.env.GITHUB_DEFAULT_REPO ?? "").trim(),
    searchApiKey: (process.env.SEARCH_API_KEY ?? "").trim(),
    searchProvider: normalizeProvider(process.env.SEARCH_PROVIDER),
  };
}
<<<<<<< Updated upstream

// Server env remains the default; explicit UI overrides only apply to that request.
export function resolveRequestTokens(request?: Request): ResolvedTokens {
  const env = getServerEnv();
  const headerGemini = cleanHeaderSecret(request?.headers.get("x-lycus-gemini-key") ?? null);
  const headerGithub = cleanHeaderSecret(request?.headers.get("x-lycus-github-token") ?? null);
  const headerSearch = cleanHeaderSecret(request?.headers.get("x-lycus-search-key") ?? null);

  const geminiApiKey = headerGemini || env.geminiApiKey;
  const githubToken = headerGithub || env.githubToken;
  const searchApiKey = headerSearch || env.searchApiKey;

  return {
    ...env,
    geminiApiKey,
    githubToken,
    searchApiKey,
    sources: {
      gemini: headerGemini ? "CLIENT_OVERRIDE" : env.geminiApiKey ? "SERVER_ENV" : "NONE",
      github: headerGithub ? "CLIENT_OVERRIDE" : env.githubToken ? "SERVER_ENV" : "NONE",
      search: headerSearch ? "CLIENT_OVERRIDE" : env.searchApiKey ? "SERVER_ENV" : "NONE",
    },
  };
}
=======
>>>>>>> Stashed changes
