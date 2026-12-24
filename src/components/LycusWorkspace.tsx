"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { CommandPalette } from "@/components/CommandPalette";
import { DocumentModal } from "@/components/DocumentModal";
import {
  FolderIndexIcon,
  GitBranchIcon,
  GlobeIcon,
  HistoryIcon,
  HomeIcon,
  KeyIcon,
  LogsIcon,
  SearchIcon,
} from "@/components/Icons";
import { LogsModal } from "@/components/LogsModal";
import { LycusLogo } from "@/components/LycusLogo";
import { AccessTokensView } from "@/components/views/AccessTokensView";
import { ConnectorView } from "@/components/views/ConnectorView";
import { FileIndexView } from "@/components/views/FileIndexView";
import { HomeView } from "@/components/views/HomeView";
import { buildApiUrl, buildTokenHeaders } from "@/lib/api-client";
import type {
  ChatAttachment,
  ChatResponse,
  ClientTokens,
  LocalIndexRecord,
  LycusSettings,
  NavSection,
  SearchLogEntry,
  SearchResponse,
  SearchResult,
  SearchSource,
  SystemStatusResponse,
} from "@/types/lycus";

const LOGS_STORAGE_KEY = "ai-lycus.logs.v1";
const SETTINGS_STORAGE_KEY = "ai-lycus.settings.v1";
const TOKENS_STORAGE_KEY = "ai-lycus.client-tokens.v1";

const DEFAULT_SETTINGS: LycusSettings = {
  defaultSource: "ALL",
  resultLimit: 10,
  autoSummarize: true,
};

const EMPTY_TOKENS: ClientTokens = {
  serverUrl: "",
  geminiApiKey: "",
  githubToken: "",
  searchApiKey: "",
};

const EMPTY_LOGS: SearchLogEntry[] = [];

const NAV_ITEMS: Array<{
  id: NavSection;
  label: string;
  mobileLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "home", label: "Home", mobileLabel: "Home", icon: HomeIcon },
  { id: "file-index", label: "File Index", mobileLabel: "Files", icon: FolderIndexIcon },
  { id: "github", label: "GitHub Docs", mobileLabel: "GitHub", icon: GitBranchIcon },
  { id: "web", label: "Web Search", mobileLabel: "Web", icon: GlobeIcon },
  { id: "settings", label: "Access & Tokens", mobileLabel: "Tokens", icon: KeyIcon },
];

const storageListeners = new Set<() => void>();
let cachedLogsRaw: string | null = null;
let cachedLogsValue: SearchLogEntry[] = EMPTY_LOGS;
let cachedSettingsRaw: string | null = null;
let cachedSettingsValue: LycusSettings = DEFAULT_SETTINGS;
let cachedTokensRaw: string | null = null;
let cachedTokensValue: ClientTokens = EMPTY_TOKENS;

function emitStorageChange() {
  storageListeners.forEach((listener) => listener());
}

function subscribeStorage(listener: () => void) {
  storageListeners.add(listener);
  function handleWindowStorage(event: StorageEvent) {
    if (
      event.key === LOGS_STORAGE_KEY ||
      event.key === SETTINGS_STORAGE_KEY ||
      event.key === TOKENS_STORAGE_KEY ||
      event.key === null
    ) {
      listener();
    }
  }
  window.addEventListener("storage", handleWindowStorage);
  return () => {
    storageListeners.delete(listener);
    window.removeEventListener("storage", handleWindowStorage);
  };
}

function getLogsSnapshot(): SearchLogEntry[] {
  try {
    const raw = window.localStorage.getItem(LOGS_STORAGE_KEY);
    if (raw === cachedLogsRaw) return cachedLogsValue;
    cachedLogsRaw = raw;
    if (!raw) {
      cachedLogsValue = EMPTY_LOGS;
      return cachedLogsValue;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      cachedLogsValue = EMPTY_LOGS;
      return cachedLogsValue;
    }
    cachedLogsValue = parsed
      .filter(
        (item): item is SearchLogEntry =>
          item &&
          typeof item.id === "string" &&
          typeof item.query === "string" &&
          typeof item.timestamp === "string" &&
          typeof item.latencyMs === "number",
      )
      .slice(0, 100);
    return cachedLogsValue;
  } catch {
    return EMPTY_LOGS;
  }
}

function getSettingsSnapshot(): LycusSettings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (raw === cachedSettingsRaw) return cachedSettingsValue;
    cachedSettingsRaw = raw;
    if (!raw) {
      cachedSettingsValue = DEFAULT_SETTINGS;
      return cachedSettingsValue;
    }
    const parsed = JSON.parse(raw) as Partial<LycusSettings>;
    const validSources: SearchSource[] = ["ALL", "LOCAL_INDEX", "GITHUB", "WEB"];
    cachedSettingsValue = {
      defaultSource: validSources.includes(parsed.defaultSource as SearchSource)
        ? (parsed.defaultSource as SearchSource)
        : "ALL",
      resultLimit:
        typeof parsed.resultLimit === "number" && [5, 10, 20].includes(parsed.resultLimit)
          ? parsed.resultLimit
          : 10,
      autoSummarize:
        typeof parsed.autoSummarize === "boolean" ? parsed.autoSummarize : true,
    };
    return cachedSettingsValue;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function getTokensSnapshot(): ClientTokens {
  try {
    const raw = window.localStorage.getItem(TOKENS_STORAGE_KEY);
    if (raw === cachedTokensRaw) return cachedTokensValue;
    cachedTokensRaw = raw;
    if (!raw) {
      cachedTokensValue = EMPTY_TOKENS;
      return cachedTokensValue;
    }
    const parsed = JSON.parse(raw) as Partial<ClientTokens>;
    cachedTokensValue = {
      serverUrl: typeof parsed.serverUrl === "string" ? parsed.serverUrl : "",
      geminiApiKey: typeof parsed.geminiApiKey === "string" ? parsed.geminiApiKey : "",
      githubToken: typeof parsed.githubToken === "string" ? parsed.githubToken : "",
      searchApiKey: typeof parsed.searchApiKey === "string" ? parsed.searchApiKey : "",
    };
    return cachedTokensValue;
  } catch {
    return EMPTY_TOKENS;
  }
}

function writeLogs(next: SearchLogEntry[]) {
  const sliced = next.slice(0, 100);
  try {
    const raw = JSON.stringify(sliced);
    window.localStorage.setItem(LOGS_STORAGE_KEY, raw);
    cachedLogsRaw = raw;
    cachedLogsValue = sliced;
  } catch {
    cachedLogsValue = sliced;
  }
  emitStorageChange();
}

function writeSettings(next: LycusSettings) {
  try {
    const raw = JSON.stringify(next);
    window.localStorage.setItem(SETTINGS_STORAGE_KEY, raw);
    cachedSettingsRaw = raw;
    cachedSettingsValue = next;
  } catch {
    cachedSettingsValue = next;
  }
  emitStorageChange();
}

function writeTokens(next: ClientTokens) {
  try {
    const raw = JSON.stringify(next);
    window.localStorage.setItem(TOKENS_STORAGE_KEY, raw);
    cachedTokensRaw = raw;
    cachedTokensValue = next;
  } catch {
    cachedTokensValue = next;
  }
  emitStorageChange();
}

interface LycusWorkspaceProps {
  initialStatus: SystemStatusResponse;
  initialRecords: LocalIndexRecord[];
}

export function LycusWorkspace({
  initialStatus,
  initialRecords,
}: LycusWorkspaceProps) {
  const [activeNav, setActiveNav] = useState<NavSection>("home");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [logsOpen, setLogsOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<SearchResult | null>(null);

  const [status, setStatus] = useState<SystemStatusResponse>(initialStatus);
  const [statusError, setStatusError] = useState(false);
  const [records, setRecords] = useState<LocalIndexRecord[]>(initialRecords);
  const [recordsLoading, setRecordsLoading] = useState(false);
  const [recordsError, setRecordsError] = useState<string | null>(null);

  const settings = useSyncExternalStore(
    subscribeStorage,
    getSettingsSnapshot,
    () => DEFAULT_SETTINGS,
  );
  const logs = useSyncExternalStore(
    subscribeStorage,
    getLogsSnapshot,
    () => EMPTY_LOGS,
  );
  const clientTokens = useSyncExternalStore(
    subscribeStorage,
    getTokensSnapshot,
    () => EMPTY_TOKENS,
  );

  const [query, setQuery] = useState("");
  const [sourceOverride, setSourceOverride] = useState<SearchSource | null>(null);
  const source = sourceOverride ?? settings.defaultSource;
  const [attachment, setAttachment] = useState<ChatAttachment | null>(null);

  const [searchData, setSearchData] = useState<SearchResponse | null>(null);
  const [chatData, setChatData] = useState<ChatResponse | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isChatting, setIsChatting] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [chatError, setChatError] = useState<string | null>(null);
  const [highlightedCitation, setHighlightedCitation] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const refreshStatus = useCallback(async () => {
    try {
      const response = await fetch(buildApiUrl("/api/status", clientTokens.serverUrl), {
        headers: buildTokenHeaders(clientTokens),
        cache: "no-store",
      });
      if (!response.ok) throw new Error("status failed");
      const data = (await response.json()) as SystemStatusResponse;
      setStatus(data);
      setStatusError(false);
      setAnnouncement("Status koneksi diperbarui.");
    } catch {
      setStatusError(true);
      setAnnouncement("Gagal memuat status backend.");
    }
  }, [clientTokens]);

  const ensureRecordsFresh = useCallback(async () => {
    setRecordsLoading(true);
    setRecordsError(null);
    try {
      const response = await fetch(buildApiUrl("/api/index", clientTokens.serverUrl), {
        cache: "no-store",
      });
      if (!response.ok) throw new Error("index failed");
      const json = (await response.json()) as { records: LocalIndexRecord[] };
      setRecords(json.records);
    } catch {
      setRecordsError("Gagal memuat ulang data indeks lokal.");
    } finally {
      setRecordsLoading(false);
    }
  }, [clientTokens.serverUrl]);

  const pushLog = useCallback(
    (entry: Omit<SearchLogEntry, "id" | "timestamp">) => {
      const next: SearchLogEntry = {
        ...entry,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toISOString(),
      };
      writeLogs([next, ...getLogsSnapshot()]);
    },
    [],
  );

  const runSearch = useCallback(
    async (overrideQuery?: string, overrideSource?: SearchSource) => {
      const effectiveQuery = (overrideQuery ?? query).trim();
      const effectiveSource = overrideSource ?? source;

      if (!effectiveQuery) {
        setSearchError("Masukkan kata kunci pencarian terlebih dahulu.");
        setActiveNav("home");
        return;
      }

      setActiveNav("home");
      setQuery(effectiveQuery);
      setSourceOverride(effectiveSource);
      setIsSearching(true);
      setSearchError(null);
      setChatError(null);
      setChatData(null);
      setHighlightedCitation(null);

      const tokenHeaders = buildTokenHeaders(clientTokens);

      try {
        const searchRes = await fetch(buildApiUrl("/api/search", clientTokens.serverUrl), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...tokenHeaders,
          },
          body: JSON.stringify({
            query: effectiveQuery,
            source: effectiveSource,
            limit: settings.resultLimit,
          }),
        });
        const searchJson = await searchRes.json();

        if (!searchRes.ok) {
          const message = searchJson.error ?? "Permintaan pencarian ditolak.";
          setSearchError(message);
          pushLog({
            query: effectiveQuery,
            source: effectiveSource,
            hitCount: 0,
            latencyMs: 0,
            status: "ERROR",
          });
          setAnnouncement(`Pencarian gagal: ${message}`);
          return;
        }

        const typedSearch = searchJson as SearchResponse;
        setSearchData(typedSearch);
        setStatus((prev) => ({
          ...prev,
          connectors: {
            ...prev.connectors,
            localIndex: typedSearch.connectors.localIndex,
            github: typedSearch.connectors.github,
            web: typedSearch.connectors.web,
          },
        }));

        const isNoMatch = typedSearch.results.length === 0 && !attachment?.textContent;
        pushLog({
          query: effectiveQuery,
          source: effectiveSource,
          hitCount: typedSearch.results.length,
          latencyMs: typedSearch.latencyMs,
          status: isNoMatch ? "NO_MATCH" : "OK",
        });

        setAnnouncement(
          isNoMatch
            ? `Tidak ada hasil cocok untuk ${effectiveQuery}.`
            : `Ditemukan ${typedSearch.results.length} hasil.`,
        );

        if (settings.autoSummarize) {
          setIsChatting(true);
          try {
            const chatRes = await fetch(buildApiUrl("/api/chat", clientTokens.serverUrl), {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                ...tokenHeaders,
              },
              body: JSON.stringify({
                query: effectiveQuery,
                results: typedSearch.results,
                attachment,
              }),
            });
            const chatJson = await chatRes.json();
            if (!chatRes.ok) {
              setChatError(chatJson.error ?? "Gagal menyusun ringkasan AI.");
            } else {
              setChatData(chatJson as ChatResponse);
            }
          } catch {
            setChatError("Gagal menghubungi endpoint /api/chat.");
          } finally {
            setIsChatting(false);
          }
        }
      } catch {
        setSearchError("Tidak dapat terhubung ke backend pencarian.");
        pushLog({
          query: effectiveQuery,
          source: effectiveSource,
          hitCount: 0,
          latencyMs: 0,
          status: "ERROR",
        });
      } finally {
        setIsSearching(false);
      }
    },
    [query, source, settings.resultLimit, settings.autoSummarize, attachment, clientTokens, pushLog],
  );

  function handleNavigate(section: NavSection) {
    setActiveNav(section);
    if (section === "file-index") {
      void ensureRecordsFresh();
    }
  }

  function handleJumpToCitation(citationIndex: number) {
    setHighlightedCitation(citationIndex);
    const el = document.getElementById(`citation-source-${citationIndex}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    if (highlightTimerRef.current !== null) {
      window.clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(() => setHighlightedCitation(null), 2400);
  }

  function handleOpenRecord(record: LocalIndexRecord) {
    setSelectedDoc({
      id: record.id,
      title: record.title,
      source: "LOCAL_INDEX",
      score: 100,
      path: record.path,
      url: record.url,
      date: record.updatedAt,
      summary: record.summary,
      excerpt: record.excerpt,
      tags: record.tags,
      fileType: record.fileType,
      sizeLabel: record.sizeLabel,
      sample: record.sample,
    });
  }

  const recentSearches = useMemo(() => {
    const seen = new Set<string>();
    const list: SearchLogEntry[] = [];
    for (const entry of logs) {
      const key = `${entry.source}:${entry.query.toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      list.push(entry);
      if (list.length >= 4) break;
    }
    return list;
  }, [logs]);

  const systemOnline = status.online && !statusError;

  return (
    <div className="relative min-h-dvh">
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>

      <div aria-live="polite" className="sr-only">
        {announcement}
      </div>

      <div className="flex min-h-dvh flex-col lg:grid lg:grid-cols-[232px_minmax(0,1fr)]">
        {/* Compact minimalist desktop sidebar */}
        <aside className="hidden border-r border-white/[0.07] bg-[#050a07]/85 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col">
          <div className="flex items-center gap-3 px-4 py-5">
            <LycusLogo size={38} rounded="xl" priority />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold tracking-tight text-ink">
                AI Lycus
              </p>
              <p className="truncate font-mono text-[11px] text-emerald-soft">
                Mansesi
              </p>
            </div>
          </div>

          <div className="px-3 pb-4">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="flex min-h-[40px] w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 text-left text-xs text-ink-muted transition-colors hover:border-white/20 hover:text-ink"
            >
              <span className="flex items-center gap-2">
                <SearchIcon className="h-3.5 w-3.5" />
                <span>Cari cepat...</span>
              </span>
              <kbd className="font-mono text-[10px] text-ink-muted">⌘K</kbd>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-3 space-y-6">
            <nav aria-label="Navigasi utama">
              <ul className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = activeNav === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        aria-current={active ? "page" : undefined}
                        onClick={() => handleNavigate(item.id)}
                        className={`flex min-h-[42px] w-full items-center gap-2.5 rounded-xl px-3 text-left text-sm transition-all active:scale-[0.98] ${
                          active
                            ? "bg-forest/70 font-medium text-lime-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                            : "text-ink-secondary hover:bg-white/[0.05] hover:text-ink"
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {recentSearches.length > 0 && (
              <div>
                <p className="mb-2 px-3 font-mono text-[10.5px] text-ink-muted">
                  Terakhir
                </p>
                <ul className="space-y-0.5">
                  {recentSearches.map((entry) => (
                    <li key={entry.id}>
                      <button
                        type="button"
                        onClick={() => {
                          void runSearch(entry.query, entry.source);
                        }}
                        className="flex min-h-[36px] w-full items-center gap-2 rounded-xl px-3 text-left text-xs text-ink-muted transition-colors hover:bg-white/[0.04] hover:text-ink"
                      >
                        <HistoryIcon className="h-3.5 w-3.5 shrink-0" />
                        <span className="min-w-0 flex-1 truncate">{entry.query}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="space-y-2 border-t border-white/[0.07] p-3">
            <button
              type="button"
              onClick={() => setLogsOpen(true)}
              className="flex min-h-[40px] w-full items-center justify-between rounded-xl px-3 text-xs text-ink-secondary transition-colors hover:bg-white/[0.05] hover:text-ink"
            >
              <span className="flex items-center gap-2">
                <LogsIcon className="h-3.5 w-3.5" />
                <span>Riwayat Log</span>
              </span>
              <span className="font-mono text-[11px] text-ink-muted">{logs.length}</span>
            </button>

            <div className="flex items-center justify-between px-3 py-1 font-mono text-[10.5px] text-ink-muted">
              <span className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className={`inline-block h-1.5 w-1.5 rounded-full ${
                    systemOnline ? "bg-lime-accent" : "bg-[#f8b4b4]"
                  }`}
                />
                {systemOnline ? "Online" : "Offline"}
              </span>
              <span>{status.localIndexCount} files</span>
            </div>
          </div>
        </aside>

        {/* Main Workspace */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Minimalist mobile top bar (safe-area ready for Capacitor) */}
          <header className="sticky top-0 z-20 flex items-center justify-between gap-2 border-b border-white/[0.06] bg-canvas/75 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-xl lg:hidden">
            <button
              type="button"
              onClick={() => handleNavigate("home")}
              className="flex items-center gap-2.5 text-left"
              aria-label="Kembali ke beranda AI Lycus"
            >
              <LycusLogo size={34} rounded="xl" priority />
              <div className="leading-tight">
                <p className="text-sm font-semibold text-ink">AI Lycus</p>
                <p className="font-mono text-[10.5px] text-emerald-soft">
                  {systemOnline ? "Online" : "Offline"} · Mansesi
                </p>
              </div>
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Buka pencarian cepat"
                className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ink-secondary transition-all hover:text-ink active:scale-95"
              >
                <SearchIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setLogsOpen(true)}
                aria-label="Buka riwayat log"
                className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ink-secondary transition-all hover:text-ink active:scale-95"
              >
                <LogsIcon className="h-4 w-4" />
              </button>
            </div>
          </header>

          <main
            id="main-content"
            tabIndex={-1}
            className="mx-auto w-full max-w-4xl flex-1 px-4 pb-28 pt-5 focus:outline-none sm:px-6 lg:px-10 lg:pb-14 lg:pt-8"
          >
            {activeNav === "home" && (
              <HomeView
                query={query}
                onQueryChange={setQuery}
                source={source}
                onSourceChange={setSourceOverride}
                attachment={attachment}
                onAttachmentChange={setAttachment}
                onSubmitSearch={runSearch}
                searchData={searchData}
                chatData={chatData}
                isSearching={isSearching}
                isChatting={isChatting}
                searchError={searchError}
                chatError={chatError}
                localIndexCount={status.localIndexCount}
                highlightedCitation={highlightedCitation}
                onJumpToCitation={handleJumpToCitation}
                onOpenLocal={(result) => setSelectedDoc(result)}
              />
            )}

            {activeNav === "file-index" && (
              <FileIndexView
                records={records}
                loading={recordsLoading}
                error={recordsError}
                onOpenLocal={(result) => setSelectedDoc(result)}
              />
            )}

            {activeNav === "github" && (
              <ConnectorView
                mode="GITHUB"
                connectorState={status.connectors.github}
                clientTokens={clientTokens}
                onOpenTokens={() => handleNavigate("settings")}
                onOpenLocal={(result) => setSelectedDoc(result)}
                onLogExternalSearch={(q, src, response) => {
                  pushLog({
                    query: q,
                    source: src,
                    hitCount: response.results.length,
                    latencyMs: response.latencyMs,
                    status: response.results.length === 0 ? "NO_MATCH" : "OK",
                  });
                }}
              />
            )}

            {activeNav === "web" && (
              <ConnectorView
                mode="WEB"
                connectorState={status.connectors.web}
                clientTokens={clientTokens}
                onOpenTokens={() => handleNavigate("settings")}
                onOpenLocal={(result) => setSelectedDoc(result)}
                onLogExternalSearch={(q, src, response) => {
                  pushLog({
                    query: q,
                    source: src,
                    hitCount: response.results.length,
                    latencyMs: response.latencyMs,
                    status: response.results.length === 0 ? "NO_MATCH" : "OK",
                  });
                }}
              />
            )}

            {activeNav === "settings" && (
              <AccessTokensView
                settings={settings}
                onUpdateSettings={(next) => {
                  writeSettings(next);
                  setSourceOverride(null);
                }}
                clientTokens={clientTokens}
                onUpdateTokens={writeTokens}
                status={status}
                onRefreshStatus={refreshStatus}
                logCount={logs.length}
                onOpenLogs={() => setLogsOpen(true)}
                onClearLogs={() => {
                  writeLogs([]);
                  setAnnouncement("Riwayat log dihapus.");
                }}
              />
            )}
          </main>
        </div>
      </div>

      {/* Mobile Instagram-style 3D frosted glass floating bottom tab bar */}
      <nav
        aria-label="Navigasi bawah seluler"
        className="lycus-float-nav fixed inset-x-3 bottom-[max(14px,env(safe-area-inset-bottom))] z-30 mx-auto max-w-md rounded-full p-1.5 lg:hidden"
      >
        <ul className="grid grid-cols-5 items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => handleNavigate(item.id)}
                  className={`flex min-h-[48px] w-full flex-col items-center justify-center gap-0.5 rounded-full px-1 transition-all active:scale-95 ${
                    active
                      ? "bg-white/[0.11] text-lime-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" />
                  <span className="truncate text-[10px] font-medium leading-none">
                    {item.mobileLabel}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        records={records}
        recentLogs={logs}
        onRunSearch={(q, src) => {
          void runSearch(q, src);
        }}
        onNavigate={handleNavigate}
        onOpenRecord={handleOpenRecord}
        onOpenLogs={() => setLogsOpen(true)}
      />

      <DocumentModal
        doc={selectedDoc}
        onClose={() => setSelectedDoc(null)}
        onAskAboutDoc={(prompt) => {
          void runSearch(prompt, "LOCAL_INDEX");
        }}
      />

      <LogsModal
        open={logsOpen}
        logs={logs}
        onClose={() => setLogsOpen(false)}
        onRerunQuery={(q, src) => {
          void runSearch(q, src);
        }}
        onClearLogs={() => {
          writeLogs([]);
          setAnnouncement("Riwayat log dihapus.");
        }}
      />
    </div>
  );
}
