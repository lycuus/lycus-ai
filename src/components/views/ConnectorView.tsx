"use client";

import { useState } from "react";
import { AlertIcon, ArrowUpIcon, CheckIcon, SearchIcon } from "@/components/Icons";
import { SearchResultCard } from "@/components/SearchResultCard";
import { buildApiUrl, buildTokenHeaders } from "@/lib/api-client";
import type { ClientTokens, ConnectorState, SearchResponse, SearchResult } from "@/types/lycus";

interface ConnectorViewProps {
  mode: "GITHUB" | "WEB";
  connectorState: ConnectorState | null;
  clientTokens: ClientTokens;
  onOpenTokens: () => void;
  onOpenLocal: (result: SearchResult) => void;
  onLogExternalSearch: (query: string, source: "GITHUB" | "WEB", response: SearchResponse) => void;
}

export function ConnectorView({
  mode,
  connectorState,
  clientTokens,
  onOpenTokens,
  onOpenLocal,
  onLogExternalSearch,
}: ConnectorViewProps) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<SearchResponse | null>(null);

  const isGitHub = mode === "GITHUB";
  const title = isGitHub ? "GitHub Docs" : "Web Search";
  const envKey = isGitHub ? "GITHUB_TOKEN" : "SEARCH_API_KEY";
  const hasLocalOverride = isGitHub
    ? Boolean(clientTokens.githubToken.trim())
    : Boolean(clientTokens.searchApiKey.trim());
  const isReady = Boolean(connectorState?.configured) || hasLocalOverride;

  async function handleSearch(event: React.FormEvent) {
    event.preventDefault();
    const clean = query.trim();
    if (!clean) {
      setError("Masukkan kata kunci terlebih dahulu.");
      return;
    }
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(buildApiUrl("/api/search", clientTokens.serverUrl), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...buildTokenHeaders(clientTokens),
        },
        body: JSON.stringify({ query: clean, source: mode, limit: 8 }),
      });
      const json = await response.json();
      if (!response.ok) {
        setError(json.error ?? "Gagal menjalankan pencarian.");
        return;
      }
      const typed = json as SearchResponse;
      setData(typed);
      onLogExternalSearch(clean, mode, typed);
    } catch {
      setError("Tidak dapat menghubungi endpoint /api/search.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6 pt-2">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">{title}</h1>
        <p className="mt-1.5 text-sm text-ink-secondary">
          {isGitHub
            ? "Telusuri repositori atau kode lewat GitHub API."
            : "Cari informasi web bersitasi lewat Tavily, Serper, atau Brave."}
        </p>
      </div>

      <section className="lycus-glass-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2 font-mono text-xs">
            {isReady ? (
              <CheckIcon className="h-4 w-4 text-lime-accent" />
            ) : (
              <AlertIcon className="h-4 w-4 text-[#fcd34d]" />
            )}
            <span className={isReady ? "text-lime-accent" : "text-[#fcd34d]"}>
              {isReady ? "ACTIVE" : "NEEDS_KEY"}
            </span>
            <code className="text-ink-muted">{envKey}</code>
          </div>
          <p className="mt-1 text-xs text-ink-secondary">
            {hasLocalOverride
              ? "Menggunakan token lokal perangkat dari Access & Tokens."
              : connectorState?.message ?? "Memeriksa status..."}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenTokens}
          className="min-h-[38px] shrink-0 rounded-full border border-white/15 bg-white/[0.04] px-3.5 text-xs text-ink transition-all hover:border-lime-accent/50 active:scale-95"
        >
          Atur token
        </button>
      </section>

      <form
        onSubmit={handleSearch}
        className="lycus-glass-surface lycus-glass-focus flex items-center gap-2 rounded-full p-2 pl-4"
      >
        <SearchIcon className="h-4 w-4 shrink-0 text-ink-muted" />
        <label htmlFor={`connector-query-${mode}`} className="sr-only">
          Cari di {title}
        </label>
        <input
          id={`connector-query-${mode}`}
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={isGitHub ? "Cari repo atau berkas..." : "Cari rujukan web..."}
          className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          aria-label={loading ? "Sedang mencari" : "Cari"}
          className="inline-flex min-h-[42px] min-w-[42px] shrink-0 items-center justify-center rounded-full bg-lime-accent text-[#050a06] transition-all hover:bg-[#bef264] active:scale-95 disabled:opacity-50"
        >
          <ArrowUpIcon className="h-4 w-4" />
        </button>
      </form>

      {error && (
        <div role="alert" className="lycus-glass-card rounded-2xl !border-[#b45309]/60 p-4 text-sm text-[#fcd34d]">
          {error}
        </div>
      )}

      {data && (
        <div className="space-y-3">
          {data.warnings.map((warning, idx) => (
            <p
              key={idx}
              className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5 font-mono text-[11px] text-[#fcd34d]"
            >
              {warning}
            </p>
          ))}
          {data.results.length === 0 ? (
            <div className="lycus-glass-card rounded-2xl p-8 text-center">
              <p className="font-mono text-xs text-[#fcd34d]">[NO_MATCH]</p>
              <p className="mt-2 text-sm text-ink-secondary">
                Tidak ada hasil dari {mode}. Tidak ada data fiktif yang ditampilkan.
              </p>
            </div>
          ) : (
            data.results.map((result) => (
              <SearchResultCard
                key={result.id}
                result={result}
                onOpenLocal={onOpenLocal}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}
