export type WebSearchProvider = "tavily" | "serper" | "brave";

export interface ServerEnv {
  geminiApiKey: string;
  geminiModel: string;
  githubToken: string;
  githubDefaultRepo: string;
  searchApiKey: string;
  searchProvider: WebSearchProvider;
}

function normalizeProvider(raw: string | undefined): WebSearchProvider {
  const value = (raw ?? "tavily").trim().toLowerCase();
  if (value === "serper" || value === "brave" || value === "tavily") {
    return value;
  }
  return "tavily";
}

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
