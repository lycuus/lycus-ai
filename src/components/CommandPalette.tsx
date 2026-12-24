"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CloseIcon, FileTextIcon, HistoryIcon, LogsIcon, SearchIcon } from "@/components/Icons";
import type { LocalIndexRecord, NavSection, SearchLogEntry, SearchSource } from "@/types/lycus";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  records: LocalIndexRecord[];
  recentLogs: SearchLogEntry[];
  onRunSearch: (query: string, source?: SearchSource) => void;
  onNavigate: (section: NavSection) => void;
  onOpenRecord: (record: LocalIndexRecord) => void;
  onOpenLogs: () => void;
}

<<<<<<< Updated upstream
const NAV_ITEMS: Array<{ section: NavSection; label: string }> = [
  { section: "home", label: "Home" },
  { section: "file-index", label: "File Index" },
  { section: "github", label: "GitHub Docs" },
  { section: "web", label: "Web Search" },
  { section: "settings", label: "Access & Tokens" },
=======
const NAV_ITEMS: Array<{ section: NavSection; label: string; desc: string }> = [
  { section: "home", label: "Home", desc: "Kembali ke ruang pencarian utama AI Lycus" },
  { section: "file-index", label: "File Index", desc: "Jelajahi metadata berkas lokal" },
  { section: "github", label: "GitHub Docs", desc: "Cari repositori dan dokumentasi GitHub" },
  { section: "web", label: "Web Search", desc: "Jalankan riset web bersitasi" },
  { section: "settings", label: "Settings", desc: "Atur default sumber dan cek env server" },
>>>>>>> Stashed changes
];

export function CommandPalette({
  open,
  onClose,
  records,
  recentLogs,
  onRunSearch,
  onNavigate,
  onOpenRecord,
  onOpenLogs,
}: CommandPaletteProps) {
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
<<<<<<< Updated upstream

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const rafId = window.requestAnimationFrame(() => inputRef.current?.focus());
=======
  const lastActiveRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    lastActiveRef.current = document.activeElement as HTMLElement | null;
    const focusId = window.requestAnimationFrame(() => inputRef.current?.focus());
>>>>>>> Stashed changes

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
<<<<<<< Updated upstream
        'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
=======
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
<<<<<<< Updated upstream
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", handleKeyDown);
      prev?.focus?.();
=======
      window.cancelAnimationFrame(focusId);
      window.removeEventListener("keydown", handleKeyDown);
      lastActiveRef.current?.focus?.();
>>>>>>> Stashed changes
    };
  }, [open, onClose]);

  const term = input.trim().toLowerCase();

  const matchingNav = useMemo(
<<<<<<< Updated upstream
    () => NAV_ITEMS.filter((item) => !term || item.label.toLowerCase().includes(term)),
=======
    () =>
      NAV_ITEMS.filter(
        (item) =>
          !term ||
          item.label.toLowerCase().includes(term) ||
          item.desc.toLowerCase().includes(term),
      ),
>>>>>>> Stashed changes
    [term],
  );

  const matchingRecords = useMemo(
    () =>
      records
        .filter(
          (rec) =>
            !term ||
            rec.title.toLowerCase().includes(term) ||
            rec.path.toLowerCase().includes(term) ||
            rec.tags.some((t) => t.toLowerCase().includes(term)),
        )
        .slice(0, 5),
    [records, term],
  );

  const matchingRecent = useMemo(() => {
    const seen = new Set<string>();
    const list: SearchLogEntry[] = [];
    for (const entry of recentLogs) {
      const key = entry.query.toLowerCase();
      if (seen.has(key)) continue;
      if (term && !key.includes(term)) continue;
      seen.add(key);
      list.push(entry);
      if (list.length >= 4) break;
    }
    return list;
  }, [recentLogs, term]);

  if (!open) return null;

  function submitQuery() {
    const clean = input.trim();
    if (!clean) return;
    setInput("");
    onClose();
    onRunSearch(clean);
  }

  return (
    <div
<<<<<<< Updated upstream
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[10vh] backdrop-blur-sm"
=======
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#020503]/85 px-4 pt-[8vh] sm:pt-[12vh]"
>>>>>>> Stashed changes
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="command-palette-title"
<<<<<<< Updated upstream
        className="lycus-glass-modal w-full max-w-lg overflow-hidden rounded-3xl"
      >
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
          <SearchIcon className="h-4 w-4 shrink-0 text-lime-accent" />
          <label htmlFor="command-palette-input" id="command-palette-title" className="sr-only">
            Cari cepat AI Lycus
=======
        className="w-full max-w-xl overflow-hidden rounded-xl border border-emerald-accent bg-panel-solid shadow-2xl shadow-black/70"
      >
        <div className="flex items-center gap-3 border-b border-rule px-4 py-3 lycus-focus-glow">
          <SearchIcon className="h-4 w-4 shrink-0 text-emerald-neon" />
          <label htmlFor="command-palette-input" id="command-palette-title" className="sr-only">
            Command palette pencarian AI Lycus
>>>>>>> Stashed changes
          </label>
          <input
            ref={inputRef}
            id="command-palette-input"
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                submitQuery();
              }
            }}
<<<<<<< Updated upstream
            placeholder="Cari berkas, perintah, atau kueri..."
            className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
=======
            placeholder="Ketik kueri pencarian, nama berkas, atau menu..."
            className="min-w-0 flex-1 bg-transparent font-mono text-sm text-ink placeholder:text-ink-muted focus:outline-none"
>>>>>>> Stashed changes
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup command palette"
<<<<<<< Updated upstream
            className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl border border-white/10 text-ink-muted transition-colors hover:text-ink"
=======
            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded border border-border-ui text-ink-muted transition-colors hover:border-emerald-accent hover:text-ink"
>>>>>>> Stashed changes
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

<<<<<<< Updated upstream
        <div className="max-h-[58vh] space-y-4 overflow-y-auto p-3">
          {input.trim() && (
            <button
              type="button"
              onClick={submitQuery}
              className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-2xl border border-lime-accent/35 bg-forest/70 px-4 text-left text-sm text-ink transition-all hover:bg-lime-accent hover:text-[#050a06] active:scale-[0.99]"
            >
              <span className="truncate font-medium">Cari &ldquo;{input.trim()}&rdquo;</span>
              <span className="shrink-0 font-mono text-[11px]">Enter</span>
            </button>
=======
        <div className="max-h-[62vh] overflow-y-auto p-3 space-y-4">
          {input.trim() && (
            <div>
              <button
                type="button"
                onClick={submitQuery}
                className="flex w-full min-h-[44px] items-center justify-between gap-2 rounded-lg border border-emerald-accent bg-forest px-3.5 py-2.5 text-left text-sm text-ink transition-colors hover:bg-emerald-accent hover:text-[#031008]"
              >
                <span className="truncate font-medium">
                  Cari &ldquo;{input.trim()}&rdquo; di AI Lycus
                </span>
                <span className="shrink-0 font-mono text-[11px]">ENTER</span>
              </button>
            </div>
>>>>>>> Stashed changes
          )}

          {matchingRecent.length > 0 && (
            <div>
<<<<<<< Updated upstream
              <p className="mb-1.5 px-2.5 font-mono text-[10.5px] text-ink-muted">Terakhir</p>
              <div className="space-y-0.5">
=======
              <p className="mb-1.5 px-2 font-mono text-[11px] text-ink-muted">RECENT SEARCHES</p>
              <div className="space-y-1">
>>>>>>> Stashed changes
                {matchingRecent.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setInput("");
                      onClose();
                      onRunSearch(item.query, item.source);
                    }}
<<<<<<< Updated upstream
                    className="flex min-h-[42px] w-full items-center justify-between gap-2 rounded-xl px-3 text-left text-sm text-ink-secondary transition-colors hover:bg-white/[0.06] hover:text-ink"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <HistoryIcon className="h-3.5 w-3.5 shrink-0 text-emerald-soft" />
                      <span className="truncate">{item.query}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[10.5px] text-ink-muted">{item.source}</span>
=======
                    className="flex w-full min-h-[44px] items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left text-sm text-ink-secondary transition-colors hover:bg-forest-soft hover:text-ink"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <HistoryIcon className="h-3.5 w-3.5 shrink-0 text-emerald-soft" />
                      <span className="truncate">{item.query}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-ink-muted">{item.source}</span>
>>>>>>> Stashed changes
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchingRecords.length > 0 && (
            <div>
<<<<<<< Updated upstream
              <p className="mb-1.5 px-2.5 font-mono text-[10.5px] text-ink-muted">Berkas Lokal</p>
              <div className="space-y-0.5">
=======
              <p className="mb-1.5 px-2 font-mono text-[11px] text-ink-muted">LOCAL INDEX</p>
              <div className="space-y-1">
>>>>>>> Stashed changes
                {matchingRecords.map((rec) => (
                  <button
                    key={rec.id}
                    type="button"
                    onClick={() => {
                      setInput("");
                      onClose();
                      onOpenRecord(rec);
                    }}
<<<<<<< Updated upstream
                    className="flex min-h-[42px] w-full items-center justify-between gap-2 rounded-xl px-3 text-left text-sm text-ink-secondary transition-colors hover:bg-white/[0.06] hover:text-ink"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <FileTextIcon className="h-3.5 w-3.5 shrink-0 text-emerald-soft" />
                      <span className="truncate">{rec.title}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[10.5px] text-ink-muted">{rec.fileType}</span>
=======
                    className="flex w-full min-h-[44px] items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left text-sm text-ink-secondary transition-colors hover:bg-forest-soft hover:text-ink"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <FileTextIcon className="h-3.5 w-3.5 shrink-0 text-emerald-soft" />
                      <span className="truncate">{rec.title}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-ink-muted">{rec.fileType}</span>
>>>>>>> Stashed changes
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
<<<<<<< Updated upstream
            <p className="mb-1.5 px-2.5 font-mono text-[10.5px] text-ink-muted">Menu</p>
            <div className="space-y-0.5">
=======
            <p className="mb-1.5 px-2 font-mono text-[11px] text-ink-muted">NAVIGASI</p>
            <div className="space-y-1">
>>>>>>> Stashed changes
              {matchingNav.map((item) => (
                <button
                  key={item.section}
                  type="button"
                  onClick={() => {
                    setInput("");
                    onClose();
                    onNavigate(item.section);
                  }}
<<<<<<< Updated upstream
                  className="flex min-h-[42px] w-full items-center rounded-xl px-3 text-left text-sm text-ink-secondary transition-colors hover:bg-white/[0.06] hover:text-ink"
                >
                  {item.label}
=======
                  className="flex w-full min-h-[44px] items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left text-sm text-ink-secondary transition-colors hover:bg-forest-soft hover:text-ink"
                >
                  <span className="font-medium text-ink">{item.label}</span>
                  <span className="hidden truncate font-mono text-[11px] text-ink-muted sm:inline">
                    {item.desc}
                  </span>
>>>>>>> Stashed changes
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setInput("");
                  onClose();
                  onOpenLogs();
                }}
<<<<<<< Updated upstream
                className="flex min-h-[42px] w-full items-center gap-2.5 rounded-xl px-3 text-left text-sm text-ink-secondary transition-colors hover:bg-white/[0.06] hover:text-ink"
              >
                <LogsIcon className="h-3.5 w-3.5 text-emerald-soft" />
                <span>Riwayat &amp; Log</span>
              </button>
            </div>
          </div>
=======
                className="flex w-full min-h-[44px] items-center gap-2 rounded-md px-2.5 py-2 text-left text-sm text-ink-secondary transition-colors hover:bg-forest-soft hover:text-ink"
              >
                <LogsIcon className="h-3.5 w-3.5 text-emerald-soft" />
                <span>View all logs</span>
              </button>
            </div>
          </div>

          {!input.trim() && matchingNav.length === 0 && matchingRecords.length === 0 && (
            <p className="px-2 py-4 text-center font-mono text-xs text-ink-muted">
              Tidak ada perintah yang cocok.
            </p>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-rule px-4 py-2 font-mono text-[11px] text-ink-muted">
          <span>Esc untuk tutup</span>
          <span>Enter untuk mencari</span>
>>>>>>> Stashed changes
        </div>
      </div>
    </div>
  );
}
