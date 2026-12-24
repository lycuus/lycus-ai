"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CloseIcon, DownloadIcon, SearchIcon, TrashIcon } from "@/components/Icons";
import type { SearchLogEntry, SearchSource } from "@/types/lycus";

interface LogsModalProps {
  open: boolean;
  logs: SearchLogEntry[];
  onClose: () => void;
  onRerunQuery: (query: string, source: SearchSource) => void;
  onClearLogs: () => void;
}

<<<<<<< Updated upstream
const SOURCE_FILTERS: SearchSource[] = ["ALL", "LOCAL_INDEX", "GITHUB", "WEB"];
=======
const SOURCE_FILTERS: Array<SearchSource> = ["ALL", "LOCAL_INDEX", "GITHUB", "WEB"];
>>>>>>> Stashed changes

export function LogsModal({
  open,
  logs,
  onClose,
  onRerunQuery,
  onClearLogs,
}: LogsModalProps) {
  const [filterText, setFilterText] = useState("");
  const [sourceFilter, setSourceFilter] = useState<SearchSource>("ALL");
  const [confirmClear, setConfirmClear] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevActive = document.activeElement as HTMLElement | null;
    window.requestAnimationFrame(() => closeBtnRef.current?.focus());

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setConfirmClear(false);
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
<<<<<<< Updated upstream
        'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
=======
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
>>>>>>> Stashed changes
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      prevActive?.focus?.();
    };
  }, [open, onClose]);

  const filtered = useMemo(() => {
    const term = filterText.trim().toLowerCase();
    return logs.filter((entry) => {
      if (sourceFilter !== "ALL" && entry.source !== sourceFilter) return false;
      if (term && !entry.query.toLowerCase().includes(term)) return false;
      return true;
    });
  }, [logs, filterText, sourceFilter]);

<<<<<<< Updated upstream
  const avgMs = useMemo(() => {
    const measured = logs.filter((item) => item.latencyMs > 0);
    if (measured.length === 0) return null;
    return Math.round(measured.reduce((acc, item) => acc + item.latencyMs, 0) / measured.length);
  }, [logs]);

=======
>>>>>>> Stashed changes
  if (!open) return null;

  function handleExportJson() {
    const blob = new Blob([JSON.stringify(logs, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ai-lycus-logs-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div
<<<<<<< Updated upstream
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
=======
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#020503]/85 p-4"
>>>>>>> Stashed changes
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          setConfirmClear(false);
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="logs-modal-title"
<<<<<<< Updated upstream
        className="lycus-glass-modal flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-white/[0.08] px-5 py-4">
          <div>
            <h2 id="logs-modal-title" className="text-base font-semibold text-ink">
              Riwayat &amp; Log Pencarian
            </h2>
            <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
              {logs.length} entri{avgMs !== null ? ` · rata-rata ${avgMs} ms` : ""}
=======
        className="flex max-h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-emerald-accent bg-panel-solid shadow-2xl shadow-black/70"
      >
        <div className="flex items-start justify-between gap-3 border-b border-rule px-5 py-4">
          <div>
            <h2 id="logs-modal-title" className="text-lg font-semibold text-ink">
              Log Pencarian Mansesi
            </h2>
            <p className="mt-0.5 font-mono text-xs text-ink-muted">
              Tersimpan lokal di browser ini ({logs.length} entri).
>>>>>>> Stashed changes
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => {
              setConfirmClear(false);
              onClose();
            }}
            aria-label="Tutup dialog log"
<<<<<<< Updated upstream
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-white/10 text-ink-muted hover:text-ink"
=======
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-border-ui text-ink-muted hover:border-emerald-accent hover:text-ink"
>>>>>>> Stashed changes
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

<<<<<<< Updated upstream
        <div className="flex flex-col gap-2.5 border-b border-white/[0.07] px-5 py-3 sm:flex-row sm:items-center">
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-white/10 bg-black/25 px-3 py-2">
=======
        <div className="flex flex-col gap-3 border-b border-rule px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-border-ui bg-canvas px-3 py-2">
>>>>>>> Stashed changes
            <SearchIcon className="h-4 w-4 shrink-0 text-ink-muted" />
            <label htmlFor="logs-filter-input" className="sr-only">
              Saring log pencarian
            </label>
            <input
              id="logs-filter-input"
              type="text"
              value={filterText}
              onChange={(event) => setFilterText(event.target.value)}
              placeholder="Saring kata kunci..."
<<<<<<< Updated upstream
              className="min-w-0 flex-1 bg-transparent text-xs text-ink placeholder:text-ink-muted focus:outline-none"
            />
          </div>
=======
              className="min-w-0 flex-1 bg-transparent font-mono text-xs text-ink placeholder:text-ink-muted focus:outline-none"
            />
          </div>

>>>>>>> Stashed changes
          <div className="flex flex-wrap gap-1.5">
            {SOURCE_FILTERS.map((source) => (
              <button
                key={source}
                type="button"
                onClick={() => setSourceFilter(source)}
<<<<<<< Updated upstream
                className={`min-h-[34px] rounded-full border px-2.5 font-mono text-[10.5px] transition-colors ${
                  sourceFilter === source
                    ? "border-lime-accent/50 bg-forest/70 text-ink"
                    : "border-white/10 text-ink-muted hover:text-ink"
                }`}
              >
                {source === "LOCAL_INDEX" ? "LOCAL" : source}
=======
                className={`min-h-[36px] rounded-md border px-2.5 font-mono text-[11px] transition-colors ${
                  sourceFilter === source
                    ? "border-emerald-neon bg-forest text-ink"
                    : "border-rule bg-panel text-ink-muted hover:border-border-ui hover:text-ink"
                }`}
              >
                {source}
>>>>>>> Stashed changes
              </button>
            ))}
          </div>
        </div>

<<<<<<< Updated upstream
        <div className="flex-1 overflow-y-auto px-5 py-3">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-sm text-ink-muted">
              {logs.length === 0
                ? "Belum ada pencarian tersimpan."
                : "Tidak ada log yang cocok dengan filter."}
            </p>
          ) : (
            <ul className="divide-y divide-white/[0.06]">
              {filtered.map((entry) => (
                <li
                  key={entry.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-ink">{entry.query}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                      {entry.source} · {entry.hitCount} hasil · {entry.latencyMs} ms ·{" "}
                      <span
                        className={
                          entry.status === "OK"
                            ? "text-emerald-soft"
                            : entry.status === "NO_MATCH"
                              ? "text-[#fcd34d]"
                              : "text-[#f8b4b4]"
                        }
                      >
                        {entry.status}
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onRerunQuery(entry.query, entry.source);
                    }}
                    className="min-h-[36px] rounded-xl border border-white/10 bg-white/[0.04] px-3 font-mono text-[11px] text-ink-secondary transition-all hover:border-lime-accent/40 hover:text-ink active:scale-95"
                  >
                    Ulangi
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] px-5 py-3.5">
=======
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {filtered.length === 0 ? (
            <div className="rounded-lg border border-rule bg-panel p-6 text-center">
              <p className="text-sm text-ink-secondary">
                {logs.length === 0
                  ? "Belum ada log pencarian. Jalankan kueri pertama dari halaman Home."
                  : "Tidak ada log yang cocok dengan filter saat ini."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-xs">
                <thead>
                  <tr className="border-b border-rule font-mono text-[11px] text-ink-muted">
                    <th className="py-2 pr-3 font-medium">Waktu</th>
                    <th className="py-2 pr-3 font-medium">Kueri</th>
                    <th className="py-2 pr-3 font-medium">Sumber</th>
                    <th className="py-2 pr-3 font-medium">Status</th>
                    <th className="py-2 pr-3 font-medium">Hasil</th>
                    <th className="py-2 pr-3 font-medium">Latensi</th>
                    <th className="py-2 font-medium text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule/70">
                  {filtered.map((entry) => (
                    <tr key={entry.id} className="hover:bg-panel/80">
                      <td className="whitespace-nowrap py-2.5 pr-3 font-mono text-[11px] text-ink-muted">
                        {new Date(entry.timestamp).toLocaleString("id-ID", {
                          day: "2-digit",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                      <td className="max-w-[220px] truncate py-2.5 pr-3 text-ink">{entry.query}</td>
                      <td className="whitespace-nowrap py-2.5 pr-3 font-mono text-[11px] text-emerald-soft">
                        {entry.source}
                      </td>
                      <td className="whitespace-nowrap py-2.5 pr-3 font-mono text-[11px]">
                        <span
                          className={
                            entry.status === "OK"
                              ? "text-emerald-soft"
                              : entry.status === "NO_MATCH"
                                ? "text-[#fcd34d]"
                                : "text-[#f8b4b4]"
                          }
                        >
                          {entry.status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap py-2.5 pr-3 font-mono text-ink-secondary">
                        {entry.hitCount}
                      </td>
                      <td className="whitespace-nowrap py-2.5 pr-3 font-mono text-ink-secondary">
                        {entry.latencyMs} ms
                      </td>
                      <td className="whitespace-nowrap py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onRerunQuery(entry.query, entry.source);
                          }}
                          className="min-h-[34px] rounded border border-border-ui bg-panel px-2.5 font-mono text-[11px] text-ink transition-colors hover:border-emerald-accent"
                        >
                          Ulangi
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-rule px-5 py-3.5">
>>>>>>> Stashed changes
          <div className="flex items-center gap-2">
            {logs.length > 0 && !confirmClear && (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
<<<<<<< Updated upstream
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/10 px-3 text-xs text-[#f8b4b4] hover:border-[#f8b4b4]/40"
              >
                <TrashIcon className="h-3.5 w-3.5" />
                Hapus
              </button>
            )}
            {confirmClear && (
              <>
=======
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-rule bg-panel px-3 font-mono text-xs text-[#f8b4b4] hover:border-[#f8b4b4]"
              >
                <TrashIcon className="h-3.5 w-3.5" />
                Hapus Log
              </button>
            )}
            {confirmClear && (
              <div className="flex items-center gap-2">
>>>>>>> Stashed changes
                <button
                  type="button"
                  onClick={() => {
                    onClearLogs();
                    setConfirmClear(false);
                  }}
<<<<<<< Updated upstream
                  className="min-h-[40px] rounded-xl border border-[#f8b4b4]/50 bg-[#2a1010] px-3 text-xs text-[#f8b4b4]"
                >
                  Konfirmasi
=======
                  className="min-h-[40px] rounded-md border border-[#f8b4b4] bg-[#2a1010] px-3 font-mono text-xs text-[#f8b4b4]"
                >
                  Konfirmasi Hapus
>>>>>>> Stashed changes
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
<<<<<<< Updated upstream
                  className="min-h-[40px] rounded-xl border border-white/10 px-3 text-xs text-ink-secondary"
                >
                  Batal
                </button>
              </>
=======
                  className="min-h-[40px] rounded-md border border-border-ui bg-panel px-3 font-mono text-xs text-ink-secondary"
                >
                  Batal
                </button>
              </div>
>>>>>>> Stashed changes
            )}
          </div>

          <button
            type="button"
            disabled={logs.length === 0}
            onClick={handleExportJson}
<<<<<<< Updated upstream
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-forest px-3.5 text-xs font-medium text-ink transition-colors hover:bg-emerald-accent hover:text-[#050a06] disabled:opacity-40"
=======
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-emerald-accent bg-forest px-3.5 font-mono text-xs text-ink transition-colors hover:bg-emerald-accent hover:text-[#031008] disabled:border-rule disabled:bg-panel disabled:text-ink-muted"
>>>>>>> Stashed changes
          >
            <DownloadIcon className="h-3.5 w-3.5" />
            Export JSON
          </button>
        </div>
      </div>
    </div>
  );
}
