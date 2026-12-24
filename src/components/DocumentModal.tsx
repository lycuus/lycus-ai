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
        'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#020503]/85 p-4"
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
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-emerald-accent bg-panel-solid shadow-2xl shadow-black/70"
      >
        <div className="flex items-start justify-between gap-3 border-b border-rule px-5 py-4">
          <div className="min-w-0">
            <div className="mb-1.5 flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="rounded border border-border-ui px-1.5 py-0.5 text-emerald-soft">
                {doc.source}
              </span>
              {doc.fileType ? <span className="text-ink-muted">{doc.fileType}</span> : null}
              {doc.sizeLabel ? <span className="text-ink-muted">{doc.sizeLabel}</span> : null}
              {doc.date ? <span className="text-ink-muted">{doc.date}</span> : null}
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
            className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-md border border-border-ui text-ink-muted transition-colors hover:border-emerald-accent hover:text-ink"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] space-y-4 overflow-y-auto px-5 py-4">
          {doc.sample && (
            <p className="rounded-md border border-rule bg-panel px-3 py-2 font-mono text-[11px] text-ink-muted">
              Entri metadata contoh dari data/files-index.json. Ganti dengan path berkas asli milik Mansesi bila siap dipakai penuh.
            </p>
          )}

          <div>
            <p className="mb-1 font-mono text-[11px] text-ink-muted">PATH BERKAS</p>
            <code className="block break-all rounded-md border border-rule bg-canvas px-3 py-2 font-mono text-xs text-emerald-soft">
              {doc.path}
            </code>
          </div>

          <div>
            <p className="mb-1 font-mono text-[11px] text-ink-muted">RINGKASAN</p>
            <p className="text-sm leading-relaxed text-ink-secondary">{doc.summary}</p>
          </div>

          {doc.excerpt && (
            <div>
              <p className="mb-1 font-mono text-[11px] text-ink-muted">KUTIPAN CATATAN</p>
              <div className="rounded-md border border-rule bg-panel p-3.5 text-sm leading-relaxed text-ink">
                {doc.excerpt}
              </div>
            </div>
          )}

          {doc.tags.length > 0 && (
            <div>
              <p className="mb-1.5 font-mono text-[11px] text-ink-muted">TAG</p>
              <div className="flex flex-wrap gap-1.5">
                {doc.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-rule bg-panel px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-rule px-5 py-3.5">
          <button
            type="button"
            onClick={copyPath}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border-ui bg-panel px-3.5 font-mono text-xs text-ink transition-colors hover:border-emerald-accent"
          >
            {copied ? <CheckIcon className="h-3.5 w-3.5 text-emerald-neon" /> : <CopyIcon />}
            {copied ? "COPIED" : "COPY PATH"}
          </button>
          <button
            type="button"
            onClick={() => {
              const target = doc.title;
              onClose();
              onAskAboutDoc(`Ringkas poin penting dari ${target}`);
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-emerald-accent bg-forest px-4 font-mono text-xs font-medium text-ink transition-colors hover:bg-emerald-accent hover:text-[#031008]"
          >
            Ringkas di AI Lycus
          </button>
        </div>
      </div>
    </div>
  );
}
