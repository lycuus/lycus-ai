"use client";

import { AlertIcon } from "@/components/Icons";
import type { ChatResponse } from "@/types/lycus";

interface ChatSynthesisPanelProps {
  chat: ChatResponse | null;
  loading: boolean;
  error: string | null;
  onJumpToCitation: (citationIndex: number) => void;
}

function renderLineWithCitations(
  line: string,
  validCount: number,
  onJumpToCitation: (citationIndex: number) => void,
) {
  const parts = line.split(/(\[\d+\])/g);
  return parts.map((part, idx) => {
    const match = part.match(/^\[(\d+)\]$/);
    if (match) {
      const citationNumber = Number(match[1]);
      if (citationNumber >= 1 && citationNumber <= validCount) {
        return (
          <button
            key={`${part}-${idx}`}
            type="button"
            onClick={() => onJumpToCitation(citationNumber)}
            aria-label={`Lihat sumber sitasi nomor ${citationNumber}`}
            className="mx-0.5 inline-flex items-center rounded-md border border-emerald-accent/35 bg-forest/60 px-1.5 py-0.5 font-mono text-[11px] text-lime-accent transition-all hover:bg-lime-accent hover:text-[#050a06] active:scale-95"
          >
            [{citationNumber}]
          </button>
        );
      }
    }
    return <span key={idx}>{part}</span>;
  });
}

export function ChatSynthesisPanel({
  chat,
  loading,
  error,
  onJumpToCitation,
}: ChatSynthesisPanelProps) {
  if (loading) {
    return (
      <section
        aria-live="polite"
        aria-busy="true"
        className="lycus-glass-surface rounded-2xl p-5"
      >
        <p className="font-mono text-xs text-emerald-soft">
          Menyusun ringkasan untuk Mansesi...
        </p>
        <div className="mt-3 space-y-2.5" aria-hidden="true">
          <div className="h-3 w-2/3 rounded-full bg-white/[0.07]" />
          <div className="h-3 w-full rounded-full bg-white/[0.05]" />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section
        role="alert"
        className="lycus-glass-card rounded-2xl !border-[#b45309]/60 p-4 text-sm text-[#fcd34d]"
      >
        <div className="flex items-start gap-2.5">
          <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <p className="text-ink-secondary">{error}</p>
        </div>
      </section>
    );
  }

  if (!chat) return null;

  const isNoMatch = chat.status === "NO_MATCH";
  const lines = chat.answer.split("\n");

  return (
    <section
      aria-live="polite"
      className={`lycus-glass-surface rounded-2xl p-5 sm:p-6 ${
        isNoMatch ? "!border-[#fcd34d]/40" : ""
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.07]">
        <div className="flex items-center gap-2.5">
          <h2 className="text-sm font-semibold text-ink">
            {isNoMatch ? "Tidak Ada Kecocokan" : "Ringkasan AI Lycus"}
          </h2>
          <span
            className={`rounded-full border px-2 py-0.5 font-mono text-[10.5px] ${
              isNoMatch
                ? "border-[#fcd34d]/50 text-[#fcd34d]"
                : "border-emerald-accent/35 text-emerald-soft"
            }`}
          >
            {isNoMatch
              ? "[NO_MATCH]"
              : chat.mode === "GEMINI"
                ? chat.model ?? "Gemini"
                : "Index Fallback"}
          </span>
        </div>
        <span className="font-mono text-[11px] text-ink-muted">
          {chat.latencyMs} ms
        </span>
      </div>

      {chat.warning && (
        <p className="mt-3 rounded-xl border border-[#fcd34d]/25 bg-black/25 px-3 py-2 font-mono text-[11px] text-[#fcd34d]">
          {chat.warning}
        </p>
      )}

      <div className="mt-3.5 space-y-2.5 text-sm leading-relaxed">
        {lines.map((line, index) => {
          if (!line.trim()) return null;
          return (
            <p key={index} className={isNoMatch ? "text-[#fde68a]" : "text-ink-secondary"}>
              {renderLineWithCitations(line, chat.citations.length, onJumpToCitation)}
            </p>
          );
        })}
      </div>

      {chat.citations.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2 border-t border-white/[0.06] pt-3.5">
          {chat.citations.map((citation) => (
            <button
              key={citation.id}
              type="button"
              onClick={() => onJumpToCitation(citation.index)}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 font-mono text-[11px] text-ink-secondary transition-all hover:border-lime-accent/40 hover:text-ink active:scale-95"
            >
              <span className="text-lime-accent">[{citation.index}]</span>
              <span className="max-w-[190px] truncate">{citation.title}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
