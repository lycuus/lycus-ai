"use client";

import { useMemo, useState } from "react";
import { SearchIcon } from "@/components/Icons";
import { SearchResultCard } from "@/components/SearchResultCard";
import type { LocalIndexRecord, SearchResult } from "@/types/lycus";

interface FileIndexViewProps {
  records: LocalIndexRecord[];
  loading: boolean;
  error: string | null;
  onOpenLocal: (result: SearchResult) => void;
}

function toSearchResult(record: LocalIndexRecord): SearchResult {
  return {
    id: record.id,
    title: record.title,
    source: "LOCAL_INDEX",
    score: 100,
    path: record.path,
    url: record.url,
    date: record.updatedAt,
    summary: record.summary,
    excerpt: record.excerpt,
    tags: record.tags,
    fileType: record.fileType,
    sizeLabel: record.sizeLabel,
    sample: record.sample,
  };
}

export function FileIndexView({
  records,
  loading,
  error,
  onOpenLocal,
}: FileIndexViewProps) {
  const [filterText, setFilterText] = useState("");
  const [selectedType, setSelectedType] = useState("ALL");
  const [sortBy, setSortBy] = useState<"newest" | "title">("newest");

  const fileTypes = useMemo(() => {
    const types = new Set(records.map((r) => r.fileType.toUpperCase()));
    return ["ALL", ...Array.from(types).sort()];
  }, [records]);

  const filtered = useMemo(() => {
    const term = filterText.trim().toLowerCase();
    const list = records.filter((rec) => {
      if (selectedType !== "ALL" && rec.fileType.toUpperCase() !== selectedType) {
        return false;
      }
      if (!term) return true;
      return (
        rec.title.toLowerCase().includes(term) ||
        rec.path.toLowerCase().includes(term) ||
        rec.category.toLowerCase().includes(term) ||
        rec.summary.toLowerCase().includes(term) ||
        rec.tags.some((t) => t.toLowerCase().includes(term))
      );
    });
    return [...list].sort((a, b) =>
      sortBy === "newest"
        ? b.updatedAt.localeCompare(a.updatedAt)
        : a.title.localeCompare(b.title),
    );
  }, [records, filterText, selectedType, sortBy]);

  return (
    <div className="mx-auto max-w-2xl space-y-6 pt-2">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">File Index</h1>
        <p className="mt-1.5 text-sm text-ink-secondary">
          Metadata lokal dari <code className="font-mono text-xs text-lime-accent">data/files-index.json</code>.
        </p>
      </div>

      <div className="lycus-glass-surface flex flex-col gap-3 rounded-2xl p-3 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl bg-black/25 px-3 py-2.5">
          <SearchIcon className="h-4 w-4 shrink-0 text-ink-muted" />
          <label htmlFor="index-filter" className="sr-only">
            Saring indeks berkas
          </label>
          <input
            id="index-filter"
            type="text"
            value={filterText}
            onChange={(event) => setFilterText(event.target.value)}
            placeholder="Saring judul, path, tag..."
            className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
        </div>

        <label htmlFor="index-sort" className="sr-only">
          Urutkan daftar indeks
        </label>
        <select
          id="index-sort"
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value as "newest" | "title")}
          className="min-h-[42px] rounded-xl border border-white/10 bg-black/30 px-3 text-xs text-ink"
        >
          <option value="newest">Terbaru</option>
          <option value="title">Judul A-Z</option>
        </select>
      </div>

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter tipe berkas">
        {fileTypes.map((type) => (
          <button
            key={type}
            type="button"
            aria-pressed={selectedType === type}
            onClick={() => setSelectedType(type)}
            className={`min-h-[36px] rounded-full border px-3.5 font-mono text-[11px] transition-all active:scale-95 ${
              selectedType === type
                ? "border-lime-accent/50 bg-forest/70 text-lime-accent"
                : "border-white/10 text-ink-muted hover:text-ink"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="font-mono text-xs text-ink-muted">Memuat indeks lokal...</p>
      ) : error ? (
        <div role="alert" className="lycus-glass-card rounded-2xl !border-[#b45309]/60 p-4 text-sm text-[#fcd34d]">
          {error}
        </div>
      ) : filtered.length === 0 ? (
        <div className="lycus-glass-card rounded-2xl p-8 text-center">
          <p className="text-sm text-ink-secondary">Tidak ada berkas yang cocok dengan filter.</p>
          <button
            type="button"
            onClick={() => {
              setFilterText("");
              setSelectedType("ALL");
            }}
            className="mt-3 min-h-[40px] rounded-full border border-white/15 px-4 text-xs text-ink hover:border-lime-accent/50"
          >
            Reset filter
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="px-1 font-mono text-[11px] text-ink-muted">
            {filtered.length} dari {records.length} berkas
          </p>
          {filtered.map((record) => (
            <SearchResultCard
              key={record.id}
              result={toSearchResult(record)}
              onOpenLocal={onOpenLocal}
            />
          ))}
        </div>
      )}
    </div>
  );
}
