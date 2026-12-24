"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon, ExternalLinkIcon, FileTextIcon } from "@/components/Icons";
import type { SearchResult } from "@/types/lycus";

interface SearchResultCardProps {
  result: SearchResult;
  citationIndex?: number;
  highlighted?: boolean;
  onOpenLocal: (result: SearchResult) => void;
}

const SOURCE_LABELS: Record<SearchResult["source"], string> = {
  LOCAL_INDEX: "LOCAL",
  GITHUB: "GITHUB",
  WEB: "WEB",
};

function safeHref(raw: string | null): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function SearchResultCard({
  result,
  citationIndex,
  highlighted = false,
  onOpenLocal,
}: SearchResultCardProps) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const timerRef = useRef<number | null>(null);
  const externalUrl = safeHref(result.url);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopyPath() {
    try {
      await navigator.clipboard.writeText(result.path);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setCopyState("idle"), 2000);
  }

  return (
    <article
      id={citationIndex ? `citation-source-${citationIndex}` : undefined}
      className={`lycus-glass-card rounded-2xl p-4 sm:p-5 ${
        highlighted ? "!border-lime-accent/70 !bg-[#0d1f15]/75" : ""
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-muted">
            {citationIndex ? (
              <span className="text-lime-accent">[{citationIndex}]</span>
            ) : null}
            <span className="text-emerald-soft">{SOURCE_LABELS[result.source]}</span>
            {result.fileType ? <span>{result.fileType}</span> : null}
            {result.date ? <span>{result.date}</span> : null}
            {result.sample ? (
              <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-ink-muted">
                Contoh
              </span>
            ) : null}
          </div>
          <h3 className="text-[15px] font-medium leading-snug text-ink sm:text-base">
            {result.title}
          </h3>
        </div>

        <span className="shrink-0 rounded-full border border-white/10 bg-black/25 px-2.5 py-0.5 font-mono text-[11px] text-lime-accent">
          {result.score}%
        </span>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
        {result.summary}
      </p>

      <div className="mt-4 flex flex-col gap-2.5 border-t border-white/[0.06] pt-3 sm:flex-row sm:items-center sm:justify-between">
        <code className="min-w-0 flex-1 break-all font-mono text-[11.5px] text-ink-muted">
          {result.path}
        </code>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyPath}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 font-mono text-[11px] text-ink-secondary transition-all hover:border-white/25 hover:text-ink active:scale-95 sm:min-h-[34px]"
          >
            {copyState === "copied" ? (
              <>
                <CheckIcon className="h-3.5 w-3.5 text-lime-accent" />
                Copied
              </>
            ) : copyState === "error" ? (
              "Gagal"
            ) : (
              <>
                <CopyIcon />
                Copy path
              </>
            )}
          </button>

          {externalUrl ? (
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-emerald-accent/40 bg-forest/70 px-3.5 font-mono text-[11px] font-medium text-ink transition-all hover:bg-emerald-accent hover:text-[#050a06] active:scale-95 sm:min-h-[34px]"
            >
              <ExternalLinkIcon />
              Open
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onOpenLocal(result)}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-emerald-accent/40 bg-forest/70 px-3.5 font-mono text-[11px] font-medium text-ink transition-all hover:bg-emerald-accent hover:text-[#050a06] active:scale-95 sm:min-h-[34px]"
            >
              <FileTextIcon className="h-3.5 w-3.5" />
              Open
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
