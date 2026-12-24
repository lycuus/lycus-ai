"use client";

import { useState } from "react";
import {
  AlertIcon,
  CheckIcon,
  EyeIcon,
  EyeOffIcon,
  LogsIcon,
  RefreshIcon,
  ServerIcon,
  TrashIcon,
} from "@/components/Icons";
import { testProviderConnection, testServerConnection } from "@/lib/api-client";
import type {
  ClientTokens,
  ConnectionTarget,
  ConnectionTestResult,
  LycusSettings,
  SearchSource,
  SystemStatusResponse,
} from "@/types/lycus";

interface AccessTokensViewProps {
  settings: LycusSettings;
  onUpdateSettings: (next: LycusSettings) => void;
  clientTokens: ClientTokens;
  onUpdateTokens: (next: ClientTokens) => void;
  status: SystemStatusResponse;
  onRefreshStatus: () => void;
  logCount: number;
  onOpenLogs: () => void;
  onClearLogs: () => void;
}

const SOURCE_OPTIONS: Array<{ value: SearchSource; label: string }> = [
  { value: "ALL", label: "All (gabungan)" },
  { value: "LOCAL_INDEX", label: "Files (lokal saja)" },
  { value: "GITHUB", label: "GitHub saja" },
  { value: "WEB", label: "Web saja" },
];

function badgeStyle(state: "ACTIVE" | "NEEDS_KEY" | "INVALID" | "ERROR") {
  if (state === "ACTIVE") return "border-emerald-accent/40 text-lime-accent";
  if (state === "NEEDS_KEY") return "border-white/15 text-ink-muted";
  return "border-[#f8b4b4]/45 text-[#f8b4b4]";
}

export function AccessTokensView({
  settings,
  onUpdateSettings,
  clientTokens,
  onUpdateTokens,
  status,
  onRefreshStatus,
  logCount,
  onOpenLogs,
  onClearLogs,
}: AccessTokensViewProps) {
  const [reveal, setReveal] = useState<Record<string, boolean>>({});
  const [testing, setTesting] = useState<Record<string, boolean>>({});
  const [results, setResults] = useState<Partial<Record<ConnectionTarget, ConnectionTestResult>>>({});
  const [confirmClear, setConfirmClear] = useState(false);

  async function runTest(target: ConnectionTarget) {
    setTesting((prev) => ({ ...prev, [target]: true }));
    try {
      const outcome =
        target === "server"
          ? await testServerConnection(clientTokens.serverUrl)
          : await testProviderConnection(target, clientTokens);
      setResults((prev) => ({ ...prev, [target]: outcome }));
    } finally {
      setTesting((prev) => ({ ...prev, [target]: false }));
    }
  }

  function updateField<K extends keyof ClientTokens>(key: K, value: ClientTokens[K]) {
    onUpdateTokens({ ...clientTokens, [key]: value });
  }

  const tokenFields: Array<{
    target: Exclude<ConnectionTarget, "server">;
    key: Exclude<keyof ClientTokens, "serverUrl">;
    envName: string;
    label: string;
    placeholder: string;
    serverActive: boolean;
    hint: string;
  }> = [
    {
      target: "gemini",
      key: "geminiApiKey",
      envName: "GEMINI_API_KEY",
      label: "Gemini API Key",
      placeholder: "AIza... (opsional override lokal)",
      serverActive: status.connectors.aiSummary.configured,
      hint: status.connectors.aiSummary.configured
        ? `Server aktif (${status.connectors.aiSummary.model}).`
        : "Belum diset di server. Mode fallback indeks aktif.",
    },
    {
      target: "github",
      key: "githubToken",
      envName: "GITHUB_TOKEN",
      label: "GitHub Token",
      placeholder: "ghp_... / github_pat_... (opsional)",
      serverActive: status.connectors.github.configured,
      hint: status.connectors.github.message,
    },
    {
      target: "web",
      key: "searchApiKey",
      envName: "SEARCH_API_KEY",
      label: "Web Search API Key",
      placeholder: "tvly-... atau key Serper/Brave (opsional)",
      serverActive: status.connectors.web.configured,
      hint: status.connectors.web.message,
    },
  ];

  const serverResult = results.server;

  return (
    <div className="mx-auto max-w-2xl space-y-6 pt-2">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink">
            Access &amp; Tokens
          </h1>
          <p className="mt-1.5 text-sm text-ink-secondary">
            Pantau koneksi backend dan atur endpoint atau token lokal untuk perangkat Mansesi.
          </p>
        </div>
        <button
          type="button"
          onClick={onRefreshStatus}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 text-xs text-ink transition-all hover:border-lime-accent/50 active:scale-95"
        >
          <RefreshIcon className="h-3.5 w-3.5" />
          Muat ulang
        </button>
      </div>

      {/* Security clarification note */}
      <p className="rounded-2xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-xs leading-relaxed text-ink-secondary">
        Secret produksi dibaca aman dari <code className="font-mono text-lime-accent">process.env</code> di server (<code className="font-mono">/api/*</code>). Kolom input di bawah bersifat opsional untuk mode lokal browser atau APK Capacitor dan disimpan terpisah hanya di perangkat ini.
      </p>

      {/* Capacitor SERVER_URL card */}
      <section className="lycus-glass-surface space-y-3 rounded-3xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ServerIcon className="h-4 w-4 text-emerald-soft" />
            <h2 className="text-sm font-semibold text-ink">Backend Server URL</h2>
          </div>
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] ${
              serverResult
                ? badgeStyle(serverResult.status)
                : clientTokens.serverUrl.trim()
                  ? "border-emerald-accent/40 text-emerald-soft"
                  : "border-white/15 text-ink-muted"
            }`}
          >
            {serverResult
              ? serverResult.status
              : clientTokens.serverUrl.trim()
                ? "CUSTOM URL"
                : "SAME ORIGIN"}
          </span>
        </div>

        <label htmlFor="token-server-url" className="block font-mono text-[11px] text-ink-muted">
          SERVER_URL (untuk build APK Capacitor)
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            id="token-server-url"
            type="url"
            value={clientTokens.serverUrl}
            onChange={(event) => updateField("serverUrl", event.target.value)}
            placeholder="https://ai-lycus.vercel.app"
            className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-white/10 bg-black/30 px-3.5 font-mono text-xs text-ink placeholder:text-ink-muted focus:border-lime-accent/50 focus:outline-none"
          />
          <button
            type="button"
            disabled={Boolean(testing.server)}
            onClick={() => runTest("server")}
            className="min-h-[44px] shrink-0 rounded-xl border border-emerald-accent/40 bg-forest/70 px-4 font-mono text-[11px] font-medium text-ink transition-all hover:bg-emerald-accent hover:text-[#050a06] active:scale-95 disabled:opacity-50"
          >
            {testing.server ? "Testing..." : "TEST CONNECTION"}
          </button>
        </div>

        {serverResult ? (
          <p
            className={`font-mono text-[11px] ${
              serverResult.ok ? "text-lime-accent" : "text-[#f8b4b4]"
            }`}
            role="status"
          >
            {serverResult.message}
          </p>
        ) : (
          <p className="text-xs text-ink-muted">
            Biarkan kosong saat berjalan di web Vercel. Isi domain produksi HTTPS saat dibungkus ke APK Android/iOS.
          </p>
        )}
      </section>

      {/* API Tokens */}
      <section className="space-y-3">
        {tokenFields.map((field) => {
          const value = clientTokens[field.key];
          const isVisible = Boolean(reveal[field.key]);
          const testResult = results[field.target];
          const displayStatus = testResult
            ? testResult.status
            : value.trim()
              ? "OVERRIDE"
              : field.serverActive
                ? "ACTIVE"
                : "NEEDS_KEY";

          return (
            <article key={field.key} className="lycus-glass-card space-y-3 rounded-3xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-medium text-ink">{field.label}</h2>
                  <code className="font-mono text-[11px] text-ink-muted">{field.envName}</code>
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] ${
                    testResult
                      ? badgeStyle(testResult.status)
                      : value.trim()
                        ? "border-lime-accent/40 text-lime-accent"
                        : field.serverActive
                          ? "border-emerald-accent/40 text-emerald-soft"
                          : "border-white/15 text-ink-muted"
                  }`}
                >
                  {displayStatus === "ACTIVE" || displayStatus === "OVERRIDE" ? (
                    <CheckIcon className="h-3 w-3" />
                  ) : (
                    <AlertIcon className="h-3 w-3" />
                  )}
                  {displayStatus === "OVERRIDE"
                    ? "LOCAL SET"
                    : displayStatus === "ACTIVE"
                      ? "AKTIF"
                      : displayStatus === "NEEDS_KEY"
                        ? "BELUM DISET"
                        : displayStatus}
                </span>
              </div>

              <label htmlFor={`input-${field.key}`} className="sr-only">
                Input lokal opsional untuk {field.envName}
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-xl border border-white/10 bg-black/30 pr-1.5 focus-within:border-lime-accent/50">
                  <input
                    id={`input-${field.key}`}
                    type={isVisible ? "text" : "password"}
                    value={value}
                    autoComplete="off"
                    onChange={(event) => updateField(field.key, event.target.value)}
                    placeholder={field.placeholder}
                    className="min-h-[44px] min-w-0 flex-1 bg-transparent px-3.5 font-mono text-xs text-ink placeholder:text-ink-muted focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setReveal((prev) => ({ ...prev, [field.key]: !prev[field.key] }))
                    }
                    aria-label={isVisible ? `Sembunyikan ${field.label}` : `Tampilkan ${field.label}`}
                    className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-ink-muted transition-colors hover:text-ink"
                  >
                    {isVisible ? <EyeOffIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
                  </button>
                </div>

                <button
                  type="button"
                  disabled={Boolean(testing[field.target])}
                  onClick={() => runTest(field.target)}
                  className="min-h-[44px] shrink-0 rounded-xl border border-white/15 bg-white/[0.04] px-4 font-mono text-[11px] font-medium text-ink transition-all hover:border-lime-accent/50 active:scale-95 disabled:opacity-50"
                >
                  {testing[field.target] ? "Testing..." : "TEST CONNECTION"}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <p
                  className={`text-xs ${
                    testResult
                      ? testResult.ok
                        ? "text-lime-accent"
                        : "text-[#f8b4b4]"
                      : "text-ink-muted"
                  }`}
                >
                  {testResult
                    ? `${testResult.message} (${testResult.source === "CLIENT_OVERRIDE" ? "lokal" : testResult.source === "SERVER_ENV" ? "server" : "kosong"})`
                    : field.hint}
                </p>

                {value.trim() && (
                  <button
                    type="button"
                    onClick={() => updateField(field.key, "")}
                    className="font-mono text-[11px] text-ink-muted underline-offset-4 hover:text-[#f8b4b4] hover:underline"
                  >
                    Hapus lokal
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </section>

      {/* Compact preferences & logs */}
      <section className="lycus-glass-card space-y-4 rounded-3xl p-5">
        <h2 className="text-sm font-semibold text-ink">Preferensi Pencarian</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="pref-default-source" className="mb-1.5 block font-mono text-[11px] text-ink-muted">
              Sumber default
            </label>
            <select
              id="pref-default-source"
              value={settings.defaultSource}
              onChange={(event) =>
                onUpdateSettings({ ...settings, defaultSource: event.target.value as SearchSource })
              }
              className="min-h-[42px] w-full rounded-xl border border-white/10 bg-black/30 px-3 text-xs text-ink"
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
              Batas hasil
            </label>
            <select
              id="pref-result-limit"
              value={settings.resultLimit}
              onChange={(event) =>
                onUpdateSettings({ ...settings, resultLimit: Number(event.target.value) })
              }
              className="min-h-[42px] w-full rounded-xl border border-white/10 bg-black/30 px-3 text-xs text-ink"
            >
              <option value={5}>5 hasil</option>
              <option value={10}>10 hasil</option>
              <option value={20}>20 hasil</option>
            </select>
          </div>
        </div>

        <label htmlFor="pref-auto-summarize" className="flex min-h-[40px] items-center gap-3 text-xs text-ink-secondary">
          <input
            id="pref-auto-summarize"
            type="checkbox"
            checked={settings.autoSummarize}
            onChange={(event) =>
              onUpdateSettings({ ...settings, autoSummarize: event.target.checked })
            }
            className="h-4 w-4 accent-[#84cc16]"
          />
          <span>Otomatis susun ringkasan AI setiap kali pencarian selesai</span>
        </label>

        <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-3.5">
          <button
            type="button"
            onClick={onOpenLogs}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 text-xs text-ink hover:border-lime-accent/50"
          >
            <LogsIcon className="h-3.5 w-3.5" />
            Lihat Log ({logCount})
          </button>

          {logCount > 0 && !confirmClear && (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/10 px-3.5 text-xs text-[#f8b4b4] hover:border-[#f8b4b4]/45"
            >
              <TrashIcon className="h-3.5 w-3.5" />
              Hapus log
            </button>
          )}
          {confirmClear && (
            <>
              <button
                type="button"
                onClick={() => {
                  onClearLogs();
                  setConfirmClear(false);
                }}
                className="min-h-[40px] rounded-full border border-[#f8b4b4]/50 bg-[#2a1010] px-3.5 text-xs text-[#f8b4b4]"
              >
                Konfirmasi
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="min-h-[40px] rounded-full border border-white/10 px-3.5 text-xs text-ink-secondary"
              >
                Batal
              </button>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
