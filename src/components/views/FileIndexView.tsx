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
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-ink sm:text-3xl">File Index</h1>
        <p className="mt-1.5 text-sm text-ink-secondary">
          Daftar lengkap metadata lokal dari <code className="font-mono text-xs text-emerald-soft">data/files-index.json</code>. Semua entri bertanda Contoh dapat diganti dengan dokumen asli milik Mansesi.
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-lg border border-border-ui bg-panel p-4 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-rule bg-canvas px-3 py-2">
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
            className="min-w-0 flex-1 bg-transparent font-mono text-xs text-ink placeholder:text-ink-muted focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="index-sort" className="sr-only">
            Urutkan daftar indeks
          </label>
          <select
            id="index-sort"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value as "newest" | "title")}
            className="min-h-[40px] rounded-md border border-border-ui bg-canvas px-3 font-mono text-xs text-ink"
          >
            <option value="newest">Terbaru</option>
            <option value="title">Judul A-Z</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter tipe berkas">
        {fileTypes.map((type) => (
          <button
            key={type}
            type="button"
            aria-pressed={selectedType === type}
            onClick={() => setSelectedType(type)}
            className={`min-h-[38px] rounded-md border px-3 font-mono text-[11px] transition-colors ${
              selectedType === type
                ? "border-emerald-neon bg-forest text-ink"
                : "border-rule bg-panel-solid text-ink-muted hover:border-border-ui hover:text-ink"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          <p className="font-mono text-xs text-ink-muted">Memuat indeks lokal...</p>
          <div className="h-28 rounded-lg border border-rule bg-panel" aria-hidden="true" />
        </div>
      ) : error ? (
        <div role="alert" className="rounded-lg border border-[#b45309] bg-panel p-4 text-sm text-[#fcd34d]">
          {error}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-lg border border-rule bg-panel p-6 text-center">
          <p className="text-sm text-ink-secondary">
            Tidak ada berkas yang cocok dengan filter tersebut.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilterText("");
              setSelectedType("ALL");
            }}
            className="mt-3 min-h-[40px] rounded-md border border-border-ui bg-panel-solid px-4 font-mono text-xs text-ink hover:border-emerald-accent"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="font-mono text-[11px] text-ink-muted">
            Menampilkan {filtered.length} dari {records.length} berkas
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
