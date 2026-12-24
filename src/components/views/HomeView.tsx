"use client";

import { useRef, useState } from "react";
import { ChatSynthesisPanel } from "@/components/ChatSynthesisPanel";
import {
  AlertIcon,
  ArrowUpIcon,
  CloseIcon,
  FileTextIcon,
  FolderIndexIcon,
  GitBranchIcon,
  GlobeIcon,
  MicIcon,
  PaperclipIcon,
} from "@/components/Icons";
import { LycusLogo } from "@/components/LycusLogo";
import { SearchResultCard } from "@/components/SearchResultCard";
import type {
  ChatAttachment,
  ChatResponse,
  SearchResponse,
  SearchResult,
  SearchSource,
} from "@/types/lycus";

interface HomeViewProps {
  query: string;
  onQueryChange: (value: string) => void;
  source: SearchSource;
  onSourceChange: (source: SearchSource) => void;
  attachment: ChatAttachment | null;
  onAttachmentChange: (attachment: ChatAttachment | null) => void;
  onSubmitSearch: (overrideQuery?: string, overrideSource?: SearchSource) => void;
  searchData: SearchResponse | null;
  chatData: ChatResponse | null;
  isSearching: boolean;
  isChatting: boolean;
  searchError: string | null;
  chatError: string | null;
  localIndexCount: number;
  highlightedCitation: number | null;
  onJumpToCitation: (citationIndex: number) => void;
  onOpenLocal: (result: SearchResult) => void;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

const SOURCE_OPTIONS: Array<{ value: SearchSource; label: string }> = [
  { value: "ALL", label: "All" },
  { value: "LOCAL_INDEX", label: "Files" },
  { value: "GITHUB", label: "GitHub" },
  { value: "WEB", label: "Web" },
];

const QUICK_PROMPTS: Array<{
  label: string;
  source: SearchSource;
  prompt: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { label: "Cari berkas penting", source: "LOCAL_INDEX", prompt: "checklist vercel env security", icon: FolderIndexIcon },
  { label: "Ringkas PDF/MD", source: "LOCAL_INDEX", prompt: "ringkas anggaran pdf q4", icon: FileTextIcon },
  { label: "Cek repo GitHub", source: "GITHUB", prompt: "nextjs tailwind dashboard", icon: GitBranchIcon },
  { label: "Riset web", source: "WEB", prompt: "Next.js Vercel security headers guide", icon: GlobeIcon },
];

const TEXT_EXTENSIONS = new Set([".md", ".txt", ".json", ".csv", ".log", ".ts", ".js"]);

export function HomeView({
  query,
  onQueryChange,
  source,
  onSourceChange,
  attachment,
  onAttachmentChange,
  onSubmitSearch,
  searchData,
  chatData,
  isSearching,
  isChatting,
  searchError,
  chatError,
  localIndexCount,
  highlightedCitation,
  onJumpToCitation,
  onOpenLocal,
}: HomeViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const composerRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const [voiceActive, setVoiceActive] = useState(false);
  const [inputNotice, setInputNotice] = useState<string | null>(null);

  const hasResultsSection = isSearching || isChatting || searchData || chatData;

  async function handleFileSelect(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setInputNotice(null);

    const ext = file.name.includes(".")
      ? `.${file.name.split(".").pop()?.toLowerCase() ?? ""}`
      : "";

    if (TEXT_EXTENSIONS.has(ext) && file.size <= 512 * 1024) {
      try {
        const text = await file.text();
        onAttachmentChange({
          name: file.name,
          type: file.type || "text/plain",
          size: file.size,
          textContent: text.slice(0, 6000),
        });
      } catch {
        setInputNotice("Gagal membaca isi berkas di browser.");
      }
    } else {
      onAttachmentChange({
        name: file.name,
        type: file.type || "application/octet-stream",
        size: file.size,
      });
      setInputNotice(`"${file.name}" dicatat sebagai metadata. Teks otomatis didukung untuk MD, TXT, JSON, CSV, dan LOG.`);
    }

    event.target.value = "";
  }

  function handleVoiceToggle() {
    setInputNotice(null);
    if (voiceActive && recognitionRef.current) {
      recognitionRef.current.stop();
      setVoiceActive(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const Recognition = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!Recognition) {
      setInputNotice("Input suara tidak didukung browser ini.");
      return;
    }

    try {
      const recognition = new Recognition();
      recognition.lang = "id-ID";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript ?? "";
        if (transcript) {
          onQueryChange(query ? `${query} ${transcript}`.trim() : transcript);
          composerRef.current?.focus();
        }
      };
      recognition.onerror = () => {
        setInputNotice("Gagal menangkap suara. Periksa izin mikrofon.");
        setVoiceActive(false);
      };
      recognition.onend = () => setVoiceActive(false);
      recognitionRef.current = recognition;
      setVoiceActive(true);
      recognition.start();
    } catch {
      setVoiceActive(false);
      setInputNotice("Gagal memulai pengenalan suara.");
    }
  }

  return (
    <div className={`space-y-8 ${hasResultsSection ? "pt-2 sm:pt-4" : "pt-8 sm:pt-16"}`}>
      <section className="text-center">
        <div className="mb-5 flex justify-center">
          <LycusLogo size={62} rounded="xl" priority />
        </div>
        <h1 className="mx-auto max-w-xl text-[clamp(1.75rem,4vw,2.6rem)] font-semibold leading-[1.15] tracking-tight text-ink">
          Ready, Mansesi.
        </h1>
        <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
          Cari berkas penting, catatan indeks, repo GitHub, atau web dalam satu tempat.
        </p>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSubmitSearch();
          }}
          className="lycus-glass-surface lycus-glass-focus mx-auto mt-8 max-w-2xl rounded-3xl p-3.5 text-left sm:p-4"
        >
          <label htmlFor="lycus-composer-input" className="sr-only">
            Tulis pencarian untuk AI Lycus
          </label>
          <textarea
            ref={composerRef}
            id="lycus-composer-input"
            rows={2}
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                onSubmitSearch();
              }
            }}
            placeholder="Cari berkas, catatan, atau topik..."
            className="w-full resize-none bg-transparent px-1.5 py-1 text-[15px] leading-relaxed text-ink placeholder:text-ink-muted focus:outline-none"
          />

          {attachment && (
            <div className="mt-2 flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-black/25 px-3 py-1.5 font-mono text-[11px] text-lime-accent">
              <span className="truncate">
                {attachment.name} ({Math.max(1, Math.round(attachment.size / 1024))} KB)
              </span>
              <button
                type="button"
                onClick={() => onAttachmentChange(null)}
                aria-label={`Hapus lampiran ${attachment.name}`}
                className="inline-flex min-h-[28px] min-w-[28px] items-center justify-center rounded-lg text-ink-muted hover:text-ink"
              >
                <CloseIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
            <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Filter sumber pencarian">
              {SOURCE_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={source === option.value}
                  onClick={() => onSourceChange(option.value)}
                  className={`min-h-[34px] rounded-full px-3 text-xs font-medium transition-all active:scale-95 ${
                    source === option.value
                      ? "bg-forest text-lime-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                      : "text-ink-muted hover:bg-white/[0.05] hover:text-ink"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="ml-auto flex items-center gap-1.5">
              <input
                ref={fileInputRef}
                type="file"
                accept=".md,.txt,.json,.csv,.pdf,.log,.ts,.js"
                onChange={handleFileSelect}
                className="sr-only"
                aria-label="Pilih berkas lampiran"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Lampirkan berkas"
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-ink-secondary transition-all hover:border-white/25 hover:text-ink active:scale-95"
              >
                <PaperclipIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleVoiceToggle}
                aria-pressed={voiceActive}
                aria-label={voiceActive ? "Hentikan input suara" : "Mulai input suara"}
                className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border transition-all active:scale-95 ${
                  voiceActive
                    ? "border-lime-accent bg-forest text-lime-accent"
                    : "border-white/10 bg-white/[0.03] text-ink-secondary hover:border-white/25 hover:text-ink"
                }`}
              >
                <MicIcon className="h-4 w-4" />
              </button>
              <button
                type="submit"
                disabled={isSearching}
                aria-label={isSearching ? "Sedang mencari" : "Kirim pencarian"}
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full bg-lime-accent text-[#050a06] transition-all hover:bg-[#bef264] active:scale-95 disabled:opacity-50"
              >
                <ArrowUpIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </form>

        {inputNotice && (
          <p className="mx-auto mt-3 max-w-xl font-mono text-[11px] text-[#fcd34d]" role="status">
            {inputNotice}
          </p>
        )}

        <div className="mx-auto mt-5 flex max-w-2xl flex-wrap justify-center gap-2">
          {QUICK_PROMPTS.map((chip) => {
            const Icon = chip.icon;
            return (
              <button
                key={chip.label}
                type="button"
                onClick={() => {
                  onQueryChange(chip.prompt);
                  onSourceChange(chip.source);
                  onSubmitSearch(chip.prompt, chip.source);
                }}
                className="lycus-glass-card inline-flex min-h-[40px] items-center gap-2 rounded-full px-3.5 text-xs text-ink-secondary hover:text-ink active:scale-95"
              >
                <Icon className="h-3.5 w-3.5 text-emerald-soft" />
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>

        {!hasResultsSection && (
          <p className="mt-8 font-mono text-[11px] text-ink-muted">
            {localIndexCount} berkas terindeks lokal · Cmd/Ctrl + K untuk cari cepat
          </p>
        )}
      </section>

      {searchError && (
        <section
          role="alert"
          className="lycus-glass-card mx-auto max-w-2xl rounded-2xl !border-[#b45309]/60 p-4 text-sm text-[#fcd34d]"
        >
          <div className="flex items-start gap-2.5">
            <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <p className="text-ink-secondary">{searchError}</p>
          </div>
        </section>
      )}

      {hasResultsSection && (
        <div className="mx-auto max-w-2xl space-y-5">
          <ChatSynthesisPanel
            chat={chatData}
            loading={isSearching || isChatting}
            error={chatError}
            onJumpToCitation={onJumpToCitation}
          />

          {searchData && searchData.warnings.length > 0 && (
            <div className="space-y-1 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 font-mono text-[11px] text-[#fcd34d]">
              {searchData.warnings.map((warning, idx) => (
                <p key={idx}>{warning}</p>
              ))}
            </div>
          )}

          {isSearching ? (
            <div className="space-y-3" aria-live="polite">
              <div className="lycus-glass-card h-28 rounded-2xl" aria-hidden="true" />
              <div className="lycus-glass-card h-28 rounded-2xl" aria-hidden="true" />
            </div>
          ) : searchData ? (
            <section aria-labelledby="results-heading" className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <h2 id="results-heading" className="font-mono text-[11px] text-ink-muted">
                  {searchData.results.length} hasil · {searchData.latencyMs} ms
                </h2>
                <span className="font-mono text-[11px] text-emerald-soft">
                  {searchData.source === "LOCAL_INDEX" ? "LOCAL" : searchData.source}
                </span>
              </div>

              {searchData.results.length === 0 ? (
                <div className="lycus-glass-card rounded-2xl p-8 text-center">
                  <p className="font-mono text-xs text-[#fcd34d]">[NO_MATCH]</p>
                  <p className="mt-2 text-sm text-ink-secondary">
                    Tidak ada berkas yang cocok. Coba kata kunci lebih singkat atau pilih filter All.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {searchData.results.map((result, idx) => (
                    <SearchResultCard
                      key={result.id}
                      result={result}
                      citationIndex={idx + 1}
                      highlighted={highlightedCitation === idx + 1}
                      onOpenLocal={onOpenLocal}
                    />
                  ))}
                </div>
              )}
            </section>
          ) : null}
        </div>
      )}
    </div>
  );
}
