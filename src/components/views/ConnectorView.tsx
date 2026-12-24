"use client";

import { useState } from "react";
import { AlertIcon, CheckIcon, SearchIcon, SendIcon } from "@/components/Icons";
import { SearchResultCard } from "@/components/SearchResultCard";
import type { ConnectorState, SearchResponse, SearchResult } from "@/types/lycus";

interface ConnectorViewProps {
  mode: "GITHUB" | "WEB";
  connectorState: ConnectorState | null;
  onOpenLocal: (result: SearchResult) => void;
  onLogExternalSearch: (query: string, source: "GITHUB" | "WEB", response: SearchResponse) => void;
}

export function ConnectorView({
  mode,
  connectorState,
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
  const subtitle = isGitHub
    ? "Cari repositori atau dokumentasi kode melalui GitHub REST API dari route handler server."
    : "Jalankan riset web bersitasi melalui Tavily, Serper, atau Brave Search API dari server.";

  async function handleSearch(event: React.FormEvent) {
    event.preventDefault();
    const clean = query.trim();
    if (!clean) {
      setError("Masukkan kata kunci pencarian terlebih dahulu.");
      return;
    }
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: clean, source: mode, limit: 8 }),
      });
      const json = await response.json();
      if (!response.ok) {
        setError(json.error ?? "Gagal menjalankan pencarian konektor.");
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
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-ink sm:text-3xl">{title}</h1>
        <p className="mt-1.5 text-sm text-ink-secondary">{subtitle}</p>
      </div>

      <section className="rounded-lg border border-border-ui bg-panel p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs">
            {connectorState?.configured ? (
              <CheckIcon className="h-4 w-4 text-emerald-neon" />
            ) : (
              <AlertIcon className="h-4 w-4 text-[#fcd34d]" />
            )}
            <span className={connectorState?.configured ? "text-emerald-soft" : "text-[#fcd34d]"}>
              {connectorState?.configured ? "ACTIVE" : "NEEDS_KEY"}
            </span>
          </div>
          <code className="rounded bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-muted">
            {envKey}
          </code>
        </div>
        <p className="mt-2 text-sm text-ink-secondary">
          {connectorState?.message ?? "Memeriksa status konfigurasi server..."}
        </p>
        {!connectorState?.configured && (
          <p className="mt-2 font-mono text-[11px] leading-relaxed text-ink-muted">
            {isGitHub
              ? "Tambahkan GITHUB_TOKEN (dan opsional GITHUB_DEFAULT_REPO=owner/repo) pada .env.local atau Environment Variables di Vercel, lalu muat ulang."
              : "Tambahkan SEARCH_API_KEY (serta SEARCH_PROVIDER=tavily | serper | brave) pada .env.local atau Environment Variables di Vercel, lalu muat ulang."}
          </p>
        )}
      </section>

      <form
        onSubmit={handleSearch}
        className="flex flex-col gap-2.5 rounded-lg border border-border-ui bg-panel p-3.5 sm:flex-row"
      >
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-rule bg-canvas px-3 py-2">
          <SearchIcon className="h-4 w-4 shrink-0 text-ink-muted" />
          <label htmlFor={`connector-query-${mode}`} className="sr-only">
            Kata kunci pencarian {title}
          </label>
          <input
            id={`connector-query-${mode}`}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={
              isGitHub
                ? "Contoh: README, deployment, nextjs config..."
                : "Contoh: Next.js App Router security headers..."
            }
            className="min-w-0 flex-1 bg-transparent font-mono text-xs text-ink placeholder:text-ink-muted focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-emerald-neon bg-emerald-accent px-5 font-mono text-xs font-semibold text-[#031008] hover:bg-emerald-neon disabled:border-rule disabled:bg-forest-soft disabled:text-ink-muted sm:min-h-[40px]"
        >
          <SendIcon className="h-3.5 w-3.5" />
          {loading ? "Mencari..." : "Cari"}
        </button>
      </form>

      {error && (
        <div role="alert" className="rounded-lg border border-[#b45309] bg-panel p-4 text-sm text-[#fcd34d]">
          {error}
        </div>
      )}

      {data && (
        <div className="space-y-3">
          {data.warnings.map((warning, idx) => (
            <p
              key={idx}
              className="rounded-md border border-rule bg-panel-solid px-3 py-2 font-mono text-[11px] text-[#fcd34d]"
            >
              {warning}
            </p>
          ))}
          {data.results.length === 0 ? (
            <div className="rounded-lg border border-rule bg-panel p-6 text-center">
              <p className="font-mono text-xs text-[#fcd34d]">[NO_MATCH]</p>
              <p className="mt-2 text-sm text-ink-secondary">
                Tidak ada hasil dari sumber {mode} untuk kueri ini. AI Lycus tidak menampilkan data palsu saat konektor kosong atau belum dikonfigurasi.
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
