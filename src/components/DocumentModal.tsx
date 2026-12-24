"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CloseIcon, CopyIcon } from "@/components/Icons";
import type { SearchResult } from "@/types/lycus";

interface DocumentModalProps {
  doc: SearchResult | null;
  onClose: () => void;
  onAskAboutDoc: (query: string) => void;
}

export function DocumentModal({ doc, onClose, onAskAboutDoc }: DocumentModalProps) {
  const [copied, setCopied] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!doc) return;
    const prevActive = document.activeElement as HTMLElement | null;
    window.requestAnimationFrame(() => closeBtnRef.current?.focus());

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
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
  }, [doc, onClose]);

  if (!doc) return null;

  async function copyPath() {
    if (!doc) return;
    try {
      await navigator.clipboard.writeText(doc.path);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="doc-modal-title"
        className="lycus-glass-modal w-full max-w-xl overflow-hidden rounded-3xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-white/[0.08] px-5 py-4">
          <div className="min-w-0">
            <div className="mb-1 flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-muted">
              <span className="text-emerald-soft">{doc.source}</span>
              {doc.fileType ? <span>{doc.fileType}</span> : null}
              {doc.sizeLabel ? <span>{doc.sizeLabel}</span> : null}
              {doc.date ? <span>{doc.date}</span> : null}
            </div>
            <h2 id="doc-modal-title" className="text-lg font-semibold text-ink">
              {doc.title}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau dokumen"
            className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl border border-white/10 text-ink-muted transition-colors hover:text-ink"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] space-y-4 overflow-y-auto px-5 py-4">
          {doc.sample && (
            <p className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[11px] text-ink-muted">
              Metadata contoh dari data/files-index.json.
            </p>
          )}

          <div>
            <p className="mb-1 font-mono text-[11px] text-ink-muted">Path</p>
            <code className="block break-all rounded-xl border border-white/[0.08] bg-black/30 px-3 py-2 font-mono text-xs text-lime-accent">
              {doc.path}
            </code>
          </div>

          <div>
            <p className="mb-1 font-mono text-[11px] text-ink-muted">Ringkasan</p>
            <p className="text-sm leading-relaxed text-ink-secondary">{doc.summary}</p>
          </div>

          {doc.excerpt && (
            <div>
              <p className="mb-1 font-mono text-[11px] text-ink-muted">Kutipan</p>
              <p className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5 text-sm leading-relaxed text-ink">
                {doc.excerpt}
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-white/[0.08] px-5 py-3.5">
          <button
            type="button"
            onClick={copyPath}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 font-mono text-xs text-ink transition-all hover:border-white/25 active:scale-95"
          >
            {copied ? <CheckIcon className="h-3.5 w-3.5 text-lime-accent" /> : <CopyIcon />}
            {copied ? "Copied" : "Copy path"}
          </button>
          <button
            type="button"
            onClick={() => {
              const target = doc.title;
              onClose();
              onAskAboutDoc(`Ringkas poin penting dari ${target}`);
            }}
            className="inline-flex min-h-[42px] items-center rounded-xl bg-lime-accent px-4 text-xs font-semibold text-[#050a06] transition-all hover:bg-[#bef264] active:scale-95"
          >
            Ringkas di AI Lycus
          </button>
        </div>
      </div>
    </div>
  );
}
