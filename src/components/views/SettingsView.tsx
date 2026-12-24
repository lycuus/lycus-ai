"use client";

import { useState } from "react";
import { AlertIcon, CheckIcon, LogsIcon, RefreshIcon, TrashIcon } from "@/components/Icons";
import type { LycusSettings, SearchSource, SystemStatusResponse } from "@/types/lycus";

interface SettingsViewProps {
  settings: LycusSettings;
  onUpdateSettings: (next: LycusSettings) => void;
  status: SystemStatusResponse | null;
  onRefreshStatus: () => void;
  logCount: number;
  onOpenLogs: () => void;
  onClearLogs: () => void;
}

const SOURCE_OPTIONS: Array<{ value: SearchSource; label: string }> = [
  { value: "ALL", label: "ALL (gabungan)" },
  { value: "LOCAL_INDEX", label: "LOCAL_INDEX saja" },
  { value: "GITHUB", label: "GITHUB saja" },
  { value: "WEB", label: "WEB saja" },
];

export function SettingsView({
  settings,
  onUpdateSettings,
  status,
  onRefreshStatus,
  logCount,
  onOpenLogs,
  onClearLogs,
}: SettingsViewProps) {
  const [confirmClear, setConfirmClear] = useState(false);

  const envRows = [
    {
      name: "GEMINI_API_KEY",
      active: Boolean(status?.connectors.aiSummary.configured),
      detail: status?.connectors.aiSummary.configured
        ? `Aktif (model: ${status.connectors.aiSummary.model})`
        : "Belum diisi (memakai ringkasan terstruktur dari indeks)",
    },
    {
      name: "GITHUB_TOKEN",
      active: Boolean(status?.connectors.github.configured),
      detail: status?.connectors.github.message ?? "Memeriksa status...",
    },
    {
      name: "SEARCH_API_KEY",
      active: Boolean(status?.connectors.web.configured),
      detail: status?.connectors.web.message ?? "Memeriksa status...",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-ink sm:text-3xl">Settings</h1>
        <p className="mt-1.5 text-sm text-ink-secondary">
          Preferensi lokal Mansesi disimpan di browser ini. Semua API key hanya dibaca di server lewat <code className="font-mono text-xs text-emerald-soft">process.env</code>.
        </p>
      </div>

      <section className="space-y-4 rounded-lg border border-border-ui bg-panel p-5">
        <h2 className="text-sm font-semibold text-ink">Preferensi Pencarian</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="pref-default-source" className="mb-1.5 block font-mono text-[11px] text-ink-muted">
              SUMBER DEFAULT
            </label>
            <select
              id="pref-default-source"
              value={settings.defaultSource}
              onChange={(event) =>
                onUpdateSettings({
                  ...settings,
                  defaultSource: event.target.value as SearchSource,
                })
              }
              className="min-h-[44px] w-full rounded-md border border-border-ui bg-canvas px-3 font-mono text-xs text-ink"
            >
              {SOURCE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pref-result-limit" className="mb-1.5 block font-mono text-[11px] text-ink-muted">
              BATAS HASIL PER KUERI
            </label>
            <select
              id="pref-result-limit"
              value={settings.resultLimit}
              onChange={(event) =>
                onUpdateSettings({
                  ...settings,
                  resultLimit: Number(event.target.value),
                })
              }
              className="min-h-[44px] w-full rounded-md border border-border-ui bg-canvas px-3 font-mono text-xs text-ink"
            >
              <option value={5}>5 hasil</option>
              <option value={10}>10 hasil</option>
              <option value={20}>20 hasil</option>
            </select>
          </div>
        </div>

        <label
          htmlFor="pref-auto-summarize"
          className="flex min-h-[44px] items-start gap-3 rounded-md border border-rule bg-panel-solid p-3"
        >
          <input
            id="pref-auto-summarize"
            type="checkbox"
            checked={settings.autoSummarize}
            onChange={(event) =>
              onUpdateSettings({
                ...settings,
                autoSummarize: event.target.checked,
              })
            }
            className="mt-1 h-4 w-4 accent-[#10b981]"
          />
          <span className="text-sm text-ink-secondary">
            Buat ringkasan AI otomatis (<code className="font-mono text-xs text-emerald-soft">POST /api/chat</code>) setiap kali pencarian selesai.
          </span>
        </label>
      </section>

      <section className="space-y-3 rounded-lg border border-border-ui bg-panel p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-ink">Status Environment Server</h2>
          <button
            type="button"
            onClick={onRefreshStatus}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-border-ui bg-panel-solid px-3 font-mono text-[11px] text-ink hover:border-emerald-accent"
          >
            <RefreshIcon className="h-3.5 w-3.5" />
            Muat Ulang Status
          </button>
        </div>

        <div className="divide-y divide-rule">
          {envRows.map((row) => (
            <div key={row.name} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                {row.active ? (
                  <CheckIcon className="h-4 w-4 shrink-0 text-emerald-neon" />
                ) : (
                  <AlertIcon className="h-4 w-4 shrink-0 text-[#fcd34d]" />
                )}
                <code className="font-mono text-xs text-ink">{row.name}</code>
              </div>
              <span className="text-xs text-ink-secondary">{row.detail}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3 rounded-lg border border-border-ui bg-panel p-5">
        <h2 className="text-sm font-semibold text-ink">Riwayat &amp; Data Lokal</h2>
        <p className="text-sm text-ink-secondary">
          Saat ini tersimpan {logCount} log pencarian di browser Mansesi.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenLogs}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border-ui bg-panel-solid px-3.5 font-mono text-xs text-ink hover:border-emerald-accent"
          >
            <LogsIcon className="h-4 w-4" />
            View all logs
          </button>

          {logCount > 0 && !confirmClear && (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-rule bg-panel-solid px-3.5 font-mono text-xs text-[#f8b4b4] hover:border-[#f8b4b4]"
            >
              <TrashIcon className="h-4 w-4" />
              Hapus Semua Log
            </button>
          )}

          {confirmClear && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onClearLogs();
                  setConfirmClear(false);
                }}
                className="min-h-[44px] rounded-md border border-[#f8b4b4] bg-[#2a1010] px-3.5 font-mono text-xs text-[#f8b4b4]"
              >
                Konfirmasi Hapus
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="min-h-[44px] rounded-md border border-border-ui bg-panel-solid px-3.5 font-mono text-xs text-ink-secondary"
              >
                Batal
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
