"use client";

import { useRef, useState } from "react";
import { ChatSynthesisPanel } from "@/components/ChatSynthesisPanel";
import {
  AlertIcon,
  CloseIcon,
  FileTextIcon,
  FolderIndexIcon,
  GitBranchIcon,
  GlobeIcon,
  MicIcon,
  PaperclipIcon,
  SendIcon,
} from "@/components/Icons";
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
  localIndexCount: number | null;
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
        setInputNotice("Gagal membaca isi berkas lampiran di browser.");
      }
    } else {
      onAttachmentChange({
        name: file.name,
        type: file.type || "application/octet-stream",
        size: file.size,
      });
      setInputNotice(
        `Lampiran "${file.name}" dicatat sebagai metadata. Ekstraksi teks otomatis tersedia untuk MD, TXT, JSON, CSV, atau LOG hingga 512 KB.`,
      );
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
      setInputNotice("Input suara tidak didukung browser ini. Silakan ketik kueri langsung.");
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
        setInputNotice("Tidak dapat menangkap audio. Periksa izin mikrofon browser.");
        setVoiceActive(false);
      };
      recognition.onend = () => {
        setVoiceActive(false);
      };
      recognitionRef.current = recognition;
      setVoiceActive(true);
      recognition.start();
    } catch {
      setVoiceActive(false);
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
        </p>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSubmitSearch();
          }}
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
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                onSubmitSearch();
              }
            }}
            placeholder="Tulis nama berkas, topik catatan, atau kata kunci... (contoh: deploy vercel, kontrak pdf, rotasi token)"
            className="w-full resize-none bg-transparent text-sm leading-relaxed text-ink placeholder:text-ink-muted focus:outline-none sm:text-[15px]"
          />

          {attachment && (
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-md border border-border-ui bg-panel-solid px-3 py-2 font-mono text-[11px] text-emerald-soft">
              <span className="truncate">
                Lampiran: {attachment.name} ({Math.max(1, Math.round(attachment.size / 1024))} KB)
                {attachment.textContent ? " · teks dimuat" : " · metadata saja"}
              </span>
              <button
                type="button"
                onClick={() => onAttachmentChange(null)}
                aria-label={`Hapus lampiran ${attachment.name}`}
                className="inline-flex min-h-[28px] min-w-[28px] items-center justify-center rounded text-ink-muted hover:text-ink"
              >
                <CloseIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-3">
            <div className="flex items-center gap-2">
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
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border-ui bg-panel-solid px-3 font-mono text-[11px] text-ink-secondary transition-colors hover:border-emerald-accent hover:text-ink sm:min-h-[38px]"
              >
                <PaperclipIcon className="h-4 w-4" />
                <span>Lampiran</span>
              </button>
              <button
                type="button"
                onClick={handleVoiceToggle}
                aria-pressed={voiceActive}
                aria-label={voiceActive ? "Hentikan input suara" : "Mulai input suara"}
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
          </div>
        </form>

        {inputNotice && (
          <p className="mt-2 font-mono text-[11px] text-[#fcd34d]" role="status">
            {inputNotice}
          </p>
        )}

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
      </section>

      {searchError && (
        <section
          role="alert"
          className="rounded-lg border border-[#b45309] bg-panel p-4 text-sm text-[#fcd34d]"
        >
          <div className="flex items-start gap-2.5">
            <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="font-mono text-xs font-medium">PENCARIAN GAGAL</p>
              <p className="mt-1 text-ink-secondary">{searchError}</p>
            </div>
          </div>
        </section>
      )}

      {(isSearching || isChatting || searchData || chatData) && (
        <div className="space-y-4">
          <ChatSynthesisPanel
            chat={chatData}
            loading={isSearching || isChatting}
            error={chatError}
            onJumpToCitation={onJumpToCitation}
          />

          {searchData && searchData.warnings.length > 0 && (
            <div className="space-y-1.5 rounded-lg border border-rule bg-panel-solid px-4 py-3 font-mono text-[11px] text-[#fcd34d]">
              {searchData.warnings.map((warning, idx) => (
                <p key={idx}>Info konektor: {warning}</p>
              ))}
            </div>
          )}

          {isSearching ? (
            <div className="space-y-3" aria-live="polite">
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
                </span>
              </div>

              {searchData.results.length === 0 ? (
                <div className="rounded-lg border border-rule bg-panel p-6 text-center">
                  <p className="font-mono text-xs text-[#fcd34d]">[NO_MATCH]</p>
                  <p className="mt-2 text-sm text-ink-secondary">
                    Belum ada berkas yang cocok dengan kata kunci tersebut. Coba perluas ke ALL atau gunakan istilah yang lebih pendek (misal: vercel, pdf, security, github).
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
    </div>
  );
}
