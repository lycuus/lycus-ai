"use client";

import { useRef, useState } from "react";
import { ChatSynthesisPanel } from "@/components/ChatSynthesisPanel";
import {
  AlertIcon,
<<<<<<< Updated upstream
  ArrowUpIcon,
=======
>>>>>>> Stashed changes
  CloseIcon,
  FileTextIcon,
  FolderIndexIcon,
  GitBranchIcon,
  GlobeIcon,
  MicIcon,
  PaperclipIcon,
<<<<<<< Updated upstream
} from "@/components/Icons";
import { LycusLogo } from "@/components/LycusLogo";
=======
  SendIcon,
} from "@/components/Icons";
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
  localIndexCount: number;
=======
  localIndexCount: number | null;
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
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
=======
  { value: "ALL", label: "ALL" },
  { value: "LOCAL_INDEX", label: "LOCAL" },
  { value: "GITHUB", label: "GITHUB" },
  { value: "WEB", label: "WEB" },
];

const QUICK_CHIPS: Array<{
  label: string;
  source: SearchSource;
  prompt: string;
}> = [
  { label: "Find File", source: "LOCAL_INDEX", prompt: "deploy vercel" },
  { label: "Summarize Doc", source: "LOCAL_INDEX", prompt: "ringkas anggaran pdf q4" },
  { label: "Search Repo", source: "GITHUB", prompt: "nextjs tailwind dashboard" },
  { label: "Web Lookup", source: "WEB", prompt: "Next.js App Router Vercel environment variables" },
>>>>>>> Stashed changes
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

<<<<<<< Updated upstream
  const hasResultsSection = isSearching || isChatting || searchData || chatData;

=======
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
        setInputNotice("Gagal membaca isi berkas di browser.");
=======
        setInputNotice("Gagal membaca isi berkas lampiran di browser.");
>>>>>>> Stashed changes
      }
    } else {
      onAttachmentChange({
        name: file.name,
        type: file.type || "application/octet-stream",
        size: file.size,
      });
<<<<<<< Updated upstream
      setInputNotice(`"${file.name}" dicatat sebagai metadata. Teks otomatis didukung untuk MD, TXT, JSON, CSV, dan LOG.`);
=======
      setInputNotice(
        `Lampiran "${file.name}" dicatat sebagai metadata. Ekstraksi teks otomatis tersedia untuk MD, TXT, JSON, CSV, atau LOG hingga 512 KB.`,
      );
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
      setInputNotice("Input suara tidak didukung browser ini.");
=======
      setInputNotice("Input suara tidak didukung browser ini. Silakan ketik kueri langsung.");
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
        setInputNotice("Gagal menangkap suara. Periksa izin mikrofon.");
        setVoiceActive(false);
      };
      recognition.onend = () => setVoiceActive(false);
=======
        setInputNotice("Tidak dapat menangkap audio. Periksa izin mikrofon browser.");
        setVoiceActive(false);
      };
      recognition.onend = () => {
        setVoiceActive(false);
      };
>>>>>>> Stashed changes
      recognitionRef.current = recognition;
      setVoiceActive(true);
      recognition.start();
    } catch {
      setVoiceActive(false);
<<<<<<< Updated upstream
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
=======
      setInputNotice("Gagal memulai pengenalan suara di browser ini.");
    }
  }

  function triggerQuickPrompt(prompt: string, targetSource: SearchSource) {
    onQueryChange(prompt);
    onSourceChange(targetSource);
    onSubmitSearch(prompt, targetSource);
  }

  return (
    <div className="space-y-6">
      <section className="pt-2 sm:pt-4">
        <h1 className="max-w-2xl text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.12] tracking-tight text-ink">
          Ready, Mansesi. What file can I find?
        </h1>
        <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
          Cari metadata berkas lokal, catatan kerja, repositori GitHub, atau rujukan web dalam satu kueri bersitasi.
>>>>>>> Stashed changes
        </p>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSubmitSearch();
          }}
<<<<<<< Updated upstream
          className="lycus-glass-surface lycus-glass-focus mx-auto mt-8 max-w-2xl rounded-3xl p-3.5 text-left sm:p-4"
        >
          <label htmlFor="lycus-composer-input" className="sr-only">
            Tulis pencarian untuk AI Lycus
          </label>
          <textarea
            ref={composerRef}
            id="lycus-composer-input"
            rows={2}
=======
          className="mt-6 rounded-xl border border-border-ui p-3.5 lycus-glass lycus-focus-glow sm:p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5">
            <label
              htmlFor="lycus-composer-input"
              className="font-mono text-[11px] font-medium text-ink-muted"
            >
              QUERY COMPOSER
            </label>
            <div className="flex flex-wrap gap-1" role="group" aria-label="Filter sumber pencarian">
              {SOURCE_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={source === option.value}
                  onClick={() => onSourceChange(option.value)}
                  className={`min-h-[32px] rounded border px-2.5 font-mono text-[11px] transition-colors ${
                    source === option.value
                      ? "border-emerald-neon bg-forest text-ink"
                      : "border-rule bg-panel-solid text-ink-muted hover:border-border-ui hover:text-ink"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <textarea
            ref={composerRef}
            id="lycus-composer-input"
            rows={3}
>>>>>>> Stashed changes
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                onSubmitSearch();
              }
            }}
<<<<<<< Updated upstream
            placeholder="Cari berkas, catatan, atau topik..."
            className="w-full resize-none bg-transparent px-1.5 py-1 text-[15px] leading-relaxed text-ink placeholder:text-ink-muted focus:outline-none"
          />

          {attachment && (
            <div className="mt-2 flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-black/25 px-3 py-1.5 font-mono text-[11px] text-lime-accent">
              <span className="truncate">
                {attachment.name} ({Math.max(1, Math.round(attachment.size / 1024))} KB)
=======
            placeholder="Tulis nama berkas, topik catatan, atau kata kunci... (contoh: deploy vercel, kontrak pdf, rotasi token)"
            className="w-full resize-none bg-transparent text-sm leading-relaxed text-ink placeholder:text-ink-muted focus:outline-none sm:text-[15px]"
          />

          {attachment && (
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-md border border-border-ui bg-panel-solid px-3 py-2 font-mono text-[11px] text-emerald-soft">
              <span className="truncate">
                Lampiran: {attachment.name} ({Math.max(1, Math.round(attachment.size / 1024))} KB)
                {attachment.textContent ? " · teks dimuat" : " · metadata saja"}
>>>>>>> Stashed changes
              </span>
              <button
                type="button"
                onClick={() => onAttachmentChange(null)}
                aria-label={`Hapus lampiran ${attachment.name}`}
<<<<<<< Updated upstream
                className="inline-flex min-h-[28px] min-w-[28px] items-center justify-center rounded-lg text-ink-muted hover:text-ink"
=======
                className="inline-flex min-h-[28px] min-w-[28px] items-center justify-center rounded text-ink-muted hover:text-ink"
>>>>>>> Stashed changes
              >
                <CloseIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

<<<<<<< Updated upstream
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
=======
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-3">
            <div className="flex items-center gap-2">
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-ink-secondary transition-all hover:border-white/25 hover:text-ink active:scale-95"
              >
                <PaperclipIcon className="h-4 w-4" />
=======
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border-ui bg-panel-solid px-3 font-mono text-[11px] text-ink-secondary transition-colors hover:border-emerald-accent hover:text-ink sm:min-h-[38px]"
              >
                <PaperclipIcon className="h-4 w-4" />
                <span>Lampiran</span>
>>>>>>> Stashed changes
              </button>
              <button
                type="button"
                onClick={handleVoiceToggle}
                aria-pressed={voiceActive}
                aria-label={voiceActive ? "Hentikan input suara" : "Mulai input suara"}
<<<<<<< Updated upstream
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
=======
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-md border px-3 font-mono text-[11px] transition-colors sm:min-h-[38px] ${
                  voiceActive
                    ? "border-emerald-neon bg-forest text-emerald-neon"
                    : "border-border-ui bg-panel-solid text-ink-secondary hover:border-emerald-accent hover:text-ink"
                }`}
              >
                <MicIcon className="h-4 w-4" />
                <span>{voiceActive ? "Mendengar..." : "Suara"}</span>
              </button>
            </div>

            <button
              type="submit"
              disabled={isSearching}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-emerald-neon bg-emerald-accent px-5 font-mono text-xs font-semibold text-[#031008] transition-colors hover:bg-emerald-neon disabled:border-rule disabled:bg-forest-soft disabled:text-ink-muted sm:min-h-[38px]"
            >
              <SendIcon className="h-4 w-4" />
              <span>{isSearching ? "Mencari..." : "Cari"}</span>
            </button>
>>>>>>> Stashed changes
          </div>
        </form>

        {inputNotice && (
<<<<<<< Updated upstream
          <p className="mx-auto mt-3 max-w-xl font-mono text-[11px] text-[#fcd34d]" role="status">
=======
          <p className="mt-2 font-mono text-[11px] text-[#fcd34d]" role="status">
>>>>>>> Stashed changes
            {inputNotice}
          </p>
        )}

<<<<<<< Updated upstream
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
=======
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Aksi cepat">
          {QUICK_CHIPS.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={() => triggerQuickPrompt(chip.prompt, chip.source)}
              className="min-h-[40px] rounded-md border border-border-ui bg-panel px-3.5 font-mono text-xs text-ink-secondary transition-colors hover:border-emerald-accent hover:bg-forest-soft hover:text-ink sm:min-h-[34px]"
            >
              {chip.label}
            </button>
          ))}
        </div>
>>>>>>> Stashed changes
      </section>

      {searchError && (
        <section
          role="alert"
<<<<<<< Updated upstream
          className="lycus-glass-card mx-auto max-w-2xl rounded-2xl !border-[#b45309]/60 p-4 text-sm text-[#fcd34d]"
        >
          <div className="flex items-start gap-2.5">
            <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <p className="text-ink-secondary">{searchError}</p>
=======
          className="rounded-lg border border-[#b45309] bg-panel p-4 text-sm text-[#fcd34d]"
        >
          <div className="flex items-start gap-2.5">
            <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="font-mono text-xs font-medium">PENCARIAN GAGAL</p>
              <p className="mt-1 text-ink-secondary">{searchError}</p>
            </div>
>>>>>>> Stashed changes
          </div>
        </section>
      )}

<<<<<<< Updated upstream
      {hasResultsSection && (
        <div className="mx-auto max-w-2xl space-y-5">
=======
      {(isSearching || isChatting || searchData || chatData) && (
        <div className="space-y-4">
>>>>>>> Stashed changes
          <ChatSynthesisPanel
            chat={chatData}
            loading={isSearching || isChatting}
            error={chatError}
            onJumpToCitation={onJumpToCitation}
          />

          {searchData && searchData.warnings.length > 0 && (
<<<<<<< Updated upstream
            <div className="space-y-1 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 font-mono text-[11px] text-[#fcd34d]">
              {searchData.warnings.map((warning, idx) => (
                <p key={idx}>{warning}</p>
=======
            <div className="space-y-1.5 rounded-lg border border-rule bg-panel-solid px-4 py-3 font-mono text-[11px] text-[#fcd34d]">
              {searchData.warnings.map((warning, idx) => (
                <p key={idx}>Info konektor: {warning}</p>
>>>>>>> Stashed changes
              ))}
            </div>
          )}

          {isSearching ? (
            <div className="space-y-3" aria-live="polite">
<<<<<<< Updated upstream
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
=======
              <p className="font-mono text-xs text-ink-muted">
                Memindai sumber {source}...
              </p>
              {[1, 2].map((skeleton) => (
                <div
                  key={skeleton}
                  aria-hidden="true"
                  className="h-32 rounded-lg border border-rule bg-panel p-4"
                >
                  <div className="h-4 w-1/3 rounded bg-forest-soft" />
                  <div className="mt-3 h-3 w-full rounded bg-forest-soft" />
                  <div className="mt-2 h-3 w-4/5 rounded bg-forest-soft" />
                </div>
              ))}
            </div>
          ) : searchData ? (
            <section aria-labelledby="results-heading" className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 id="results-heading" className="font-mono text-xs text-ink-muted">
                  HASIL PENCARIAN ({searchData.results.length}) · {searchData.source} · {searchData.latencyMs} ms
                </h2>
                <span className="font-mono text-[11px] text-emerald-soft">
                  Kueri: &ldquo;{searchData.query}&rdquo;
>>>>>>> Stashed changes
                </span>
              </div>

              {searchData.results.length === 0 ? (
<<<<<<< Updated upstream
                <div className="lycus-glass-card rounded-2xl p-8 text-center">
                  <p className="font-mono text-xs text-[#fcd34d]">[NO_MATCH]</p>
                  <p className="mt-2 text-sm text-ink-secondary">
                    Tidak ada berkas yang cocok. Coba kata kunci lebih singkat atau pilih filter All.
=======
                <div className="rounded-lg border border-rule bg-panel p-6 text-center">
                  <p className="font-mono text-xs text-[#fcd34d]">[NO_MATCH]</p>
                  <p className="mt-2 text-sm text-ink-secondary">
                    Belum ada berkas yang cocok dengan kata kunci tersebut. Coba perluas ke ALL atau gunakan istilah yang lebih pendek (misal: vercel, pdf, security, github).
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
=======

      {/* Varied card hierarchy: primary local index card spans wider on sm+ */}
      <section aria-labelledby="quick-prompts-heading" className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h2 id="quick-prompts-heading" className="font-mono text-[11px] text-ink-muted">
            PROMPT CEPAT
          </h2>
          <span className="font-mono text-[11px] text-ink-muted">
            4 pintasan aktif
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <button
            type="button"
            onClick={() => triggerQuickPrompt("checklist vercel env security", "LOCAL_INDEX")}
            className="group flex min-h-[120px] flex-col justify-between rounded-lg border border-emerald-accent/70 bg-panel p-4 text-left transition-colors hover:border-emerald-neon hover:bg-[#091c12] sm:col-span-2 lg:col-span-2"
          >
            <div className="flex w-full items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] text-emerald-soft">
                <FolderIndexIcon className="h-4 w-4" />
                LOCAL_INDEX
              </span>
              <span className="font-mono text-[11px] text-ink-muted">
                {localIndexCount !== null ? `${localIndexCount} entri indeks` : "Indeks lokal"}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-base font-semibold text-ink group-hover:text-emerald-neon">
                Cari Berkas Penting
              </p>
              <p className="mt-1 text-sm text-ink-secondary">
                Temukan checklist deployment, kebijakan rotasi token, runbook PostgreSQL, dan metadata kontrak.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => triggerQuickPrompt("ringkas laporan pdf anggaran q4", "LOCAL_INDEX")}
            className="group flex min-h-[120px] flex-col justify-between rounded-lg border border-border-ui/70 bg-panel-solid p-4 text-left transition-colors hover:border-emerald-accent hover:bg-panel"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[11px] text-ink-muted group-hover:text-emerald-soft">
              <FileTextIcon className="h-4 w-4" />
              PDF / MD
            </span>
            <div className="mt-4">
              <p className="text-sm font-semibold text-ink">Ringkas PDF/MD</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                Ambil ringkasan cepat dari metadata laporan PDF dan catatan Markdown.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => triggerQuickPrompt("github token api connector", "GITHUB")}
            className="group flex min-h-[104px] flex-col justify-between rounded-lg border border-border-ui/70 bg-panel-solid p-4 text-left transition-colors hover:border-emerald-accent hover:bg-panel"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[11px] text-ink-muted group-hover:text-emerald-soft">
              <GitBranchIcon className="h-4 w-4" />
              GITHUB
            </span>
            <div className="mt-3">
              <p className="text-sm font-semibold text-ink">Cek Repo GitHub</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                Telusuri kode atau repo lewat GitHub API (butuh GITHUB_TOKEN).
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => triggerQuickPrompt("Next.js Vercel security headers guide", "WEB")}
            className="group flex min-h-[104px] flex-col justify-between rounded-lg border border-border-ui/70 bg-panel-solid p-4 text-left transition-colors hover:border-emerald-accent hover:bg-panel sm:col-span-1 lg:col-span-2"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[11px] text-ink-muted group-hover:text-emerald-soft">
              <GlobeIcon className="h-4 w-4" />
              WEB SEARCH
            </span>
            <div className="mt-3">
              <p className="text-sm font-semibold text-ink">Riset Web</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                Cari rujukan web lewat Tavily, Serper, atau Brave (butuh SEARCH_API_KEY).
              </p>
            </div>
          </button>
        </div>
      </section>
>>>>>>> Stashed changes
    </div>
  );
}
