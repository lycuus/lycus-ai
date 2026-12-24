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
  LOCAL_INDEX: "LOCAL_INDEX",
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
      className={`rounded-lg border bg-panel p-4 transition-colors ${
        highlighted
          ? "border-emerald-neon bg-[#091c12]"
          : "border-border-ui/70 hover:border-emerald-accent"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex flex-wrap items-center gap-2 font-mono text-[11px]">
            {citationIndex ? (
              <span className="inline-flex items-center rounded bg-forest px-1.5 py-0.5 font-medium text-ink">
                [{citationIndex}]
              </span>
            ) : null}
            <span className="rounded border border-border-ui px-1.5 py-0.5 text-emerald-soft">
              {SOURCE_LABELS[result.source]}
            </span>
            {result.fileType ? (
              <span className="text-ink-muted">{result.fileType}</span>
            ) : null}
            {result.date ? <span className="text-ink-muted">{result.date}</span> : null}
            {result.sample ? (
              <span className="rounded border border-rule px-1.5 py-0.5 text-ink-muted">
                Contoh
              </span>
            ) : null}
          </div>
          <h3 className="text-base font-semibold leading-snug text-ink">
            {result.title}
          </h3>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-1 font-mono text-[11px]">
          <span className="text-emerald-neon">SKOR {result.score}%</span>
          <div
            aria-hidden="true"
            className="h-1.5 w-20 overflow-hidden rounded-sm bg-canvas-elevated border border-rule"
          >
            <div
              className="h-full bg-emerald-accent"
              style={{ width: `${Math.min(100, Math.max(8, result.score))}%` }}
            />
          </div>
        </div>
      </div>

      <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
        {result.summary}
      </p>

      {result.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {result.tags.slice(0, 6).map((tag) => (
            <span
              key={tag}
              className="rounded border border-rule bg-panel-solid px-2 py-0.5 font-mono text-[11px] text-ink-muted"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-4 flex flex-col gap-2.5 border-t border-rule pt-3 sm:flex-row sm:items-center sm:justify-between">
        <code className="min-w-0 flex-1 break-all rounded bg-canvas px-2.5 py-1.5 font-mono text-[12px] text-ink-muted">
          {result.path}
        </code>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyPath}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-border-ui bg-panel-solid px-3 font-mono text-[11px] font-medium text-ink transition-colors hover:border-emerald-accent hover:bg-forest-soft sm:min-h-[34px]"
          >
            {copyState === "copied" ? (
              <>
                <CheckIcon className="h-3.5 w-3.5 text-emerald-neon" />
                COPIED
              </>
            ) : copyState === "error" ? (
              "COPY GAGAL"
            ) : (
              <>
                <CopyIcon />
                COPY PATH
              </>
            )}
          </button>

          {externalUrl ? (
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-emerald-accent bg-forest px-3 font-mono text-[11px] font-medium text-ink transition-colors hover:bg-emerald-accent hover:text-[#031008] sm:min-h-[34px]"
            >
              <ExternalLinkIcon />
              OPEN
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onOpenLocal(result)}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-emerald-accent bg-forest px-3 font-mono text-[11px] font-medium text-ink transition-colors hover:bg-emerald-accent hover:text-[#031008] sm:min-h-[34px]"
            >
              <FileTextIcon className="h-3.5 w-3.5" />
              OPEN
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
