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
            className="mx-0.5 inline-flex items-center rounded border border-border-ui bg-forest px-1.5 py-0.5 font-mono text-[11px] font-medium text-ink transition-colors hover:border-emerald-neon hover:bg-emerald-accent hover:text-[#031008]"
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
        className="rounded-lg border border-border-ui bg-panel p-5"
      >
        <div className="flex items-center gap-2 font-mono text-xs text-emerald-soft">
          <span className="inline-block h-2 w-2 rounded-sm bg-emerald-neon" aria-hidden="true" />
          <span>Menyusun ringkasan AI Lycus untuk Mansesi...</span>
        </div>
        <div className="mt-3 space-y-2" aria-hidden="true">
          <div className="h-3.5 w-3/4 rounded bg-forest-soft" />
          <div className="h-3.5 w-full rounded bg-forest-soft" />
          <div className="h-3.5 w-2/3 rounded bg-forest-soft" />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section
        role="alert"
        className="rounded-lg border border-[#b45309] bg-panel p-4 text-sm text-[#fcd34d]"
      >
        <div className="flex items-start gap-2.5">
          <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <p className="font-mono text-xs font-medium">RINGKASAN GAGAL</p>
            <p className="mt-1 text-ink-secondary">{error}</p>
          </div>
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
      className={`rounded-lg border p-5 ${
        isNoMatch ? "border-[#b45309] bg-[#161206]" : "border-border-ui bg-panel"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-sm font-semibold text-ink">
            {isNoMatch ? "Status Kecocokan" : "Ringkasan AI Lycus"}
          </h2>
          {isNoMatch ? (
            <span className="rounded border border-[#fcd34d] px-2 py-0.5 font-mono text-[11px] font-medium text-[#fcd34d]">
              [NO_MATCH]
            </span>
          ) : (
            <span className="rounded border border-emerald-accent px-2 py-0.5 font-mono text-[11px] text-emerald-soft">
              {chat.mode === "GEMINI" ? `GEMINI (${chat.model ?? "live"})` : "INDEX SYNTHESIS"}
            </span>
          )}
        </div>
        <span className="font-mono text-[11px] text-ink-muted">
          {chat.latencyMs} ms
        </span>
      </div>

      {chat.warning && (
        <p className="mt-3 rounded border border-rule bg-panel-solid px-3 py-2 font-mono text-[11px] text-[#fcd34d]">
          Catatan: {chat.warning}
        </p>
      )}

      <div className="mt-3 space-y-2 text-sm leading-relaxed text-ink">
        {lines.map((line, index) => {
          if (!line.trim()) {
            return <div key={index} className="h-1" aria-hidden="true" />;
          }
          return (
            <p key={index} className={isNoMatch ? "text-[#fde68a]" : "text-ink-secondary"}>
              {renderLineWithCitations(line, chat.citations.length, onJumpToCitation)}
            </p>
          );
        })}
      </div>

      {chat.citations.length > 0 && (
        <div className="mt-4 border-t border-rule pt-3">
          <p className="mb-2 font-mono text-[11px] text-ink-muted">SITASI SUMBER</p>
          <div className="flex flex-wrap gap-2">
            {chat.citations.map((citation) => (
              <button
                key={citation.id}
                type="button"
                onClick={() => onJumpToCitation(citation.index)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-rule bg-panel-solid px-2.5 py-1 font-mono text-[11px] text-ink-secondary transition-colors hover:border-emerald-accent hover:text-ink"
              >
                <span className="text-emerald-neon">[{citation.index}]</span>
                <span className="max-w-[200px] truncate">{citation.title}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
