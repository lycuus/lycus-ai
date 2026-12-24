"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
<<<<<<< Updated upstream
import { CommandPalette } from "@/components/CommandPalette";
import { DocumentModal } from "@/components/DocumentModal";
import {
=======
import { ActivityChart } from "@/components/ActivityChart";
import { CommandPalette } from "@/components/CommandPalette";
import { DocumentModal } from "@/components/DocumentModal";
import {
  ActivityIcon,
  AlertIcon,
  CheckIcon,
  CloseIcon,
>>>>>>> Stashed changes
  FolderIndexIcon,
  GitBranchIcon,
  GlobeIcon,
  HistoryIcon,
  HomeIcon,
<<<<<<< Updated upstream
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
=======
  LogsIcon,
  LycusMark,
  MenuIcon,
  SearchIcon,
  SlidersIcon,
} from "@/components/Icons";
import { LogsModal } from "@/components/LogsModal";
import { ConnectorView } from "@/components/views/ConnectorView";
import { FileIndexView } from "@/components/views/FileIndexView";
import { HomeView } from "@/components/views/HomeView";
import { SettingsView } from "@/components/views/SettingsView";
import type {
  ChatAttachment,
  ChatResponse,
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
const TOKENS_STORAGE_KEY = "ai-lycus.client-tokens.v1";
=======
>>>>>>> Stashed changes

const DEFAULT_SETTINGS: LycusSettings = {
  defaultSource: "ALL",
  resultLimit: 10,
  autoSummarize: true,
};

<<<<<<< Updated upstream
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

=======
const NAV_GROUPS: Array<{
  label: string;
  items: Array<{ id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }>;
}> = [
  {
    label: "WORKSPACE",
    items: [
      { id: "home", label: "Home", icon: HomeIcon },
      { id: "file-index", label: "File Index", icon: FolderIndexIcon },
      { id: "github", label: "GitHub Docs", icon: GitBranchIcon },
      { id: "web", label: "Web Search", icon: GlobeIcon },
    ],
  },
  {
    label: "SYSTEM",
    items: [{ id: "settings", label: "Settings", icon: SlidersIcon }],
  },
];

const EMPTY_LOGS: SearchLogEntry[] = [];
>>>>>>> Stashed changes
const storageListeners = new Set<() => void>();
let cachedLogsRaw: string | null = null;
let cachedLogsValue: SearchLogEntry[] = EMPTY_LOGS;
let cachedSettingsRaw: string | null = null;
let cachedSettingsValue: LycusSettings = DEFAULT_SETTINGS;
<<<<<<< Updated upstream
let cachedTokensRaw: string | null = null;
let cachedTokensValue: ClientTokens = EMPTY_TOKENS;
=======
>>>>>>> Stashed changes

function emitStorageChange() {
  storageListeners.forEach((listener) => listener());
}

function subscribeStorage(listener: () => void) {
  storageListeners.add(listener);
  function handleWindowStorage(event: StorageEvent) {
<<<<<<< Updated upstream
    if (
      event.key === LOGS_STORAGE_KEY ||
      event.key === SETTINGS_STORAGE_KEY ||
      event.key === TOKENS_STORAGE_KEY ||
      event.key === null
    ) {
=======
    if (event.key === LOGS_STORAGE_KEY || event.key === SETTINGS_STORAGE_KEY || event.key === null) {
>>>>>>> Stashed changes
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

<<<<<<< Updated upstream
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

=======
>>>>>>> Stashed changes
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

<<<<<<< Updated upstream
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

=======
>>>>>>> Stashed changes
interface LycusWorkspaceProps {
  initialStatus: SystemStatusResponse;
  initialRecords: LocalIndexRecord[];
}

export function LycusWorkspace({
  initialStatus,
  initialRecords,
}: LycusWorkspaceProps) {
  const [activeNav, setActiveNav] = useState<NavSection>("home");
<<<<<<< Updated upstream
=======
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
  const clientTokens = useSyncExternalStore(
    subscribeStorage,
    getTokensSnapshot,
    () => EMPTY_TOKENS,
  );
=======
>>>>>>> Stashed changes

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

<<<<<<< Updated upstream
=======
  const mobileMenuTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
=======
    if (!mobileMenuOpen) return;
    const prevTrigger = mobileMenuTriggerRef.current;
    window.requestAnimationFrame(() => {
      const firstBtn = mobileDrawerRef.current?.querySelector<HTMLElement>("button");
      firstBtn?.focus();
    });
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileMenuOpen(false);
        prevTrigger?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
>>>>>>> Stashed changes
    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const refreshStatus = useCallback(async () => {
    try {
<<<<<<< Updated upstream
      const response = await fetch(buildApiUrl("/api/status", clientTokens.serverUrl), {
        headers: buildTokenHeaders(clientTokens),
        cache: "no-store",
      });
=======
      const response = await fetch("/api/status", { cache: "no-store" });
>>>>>>> Stashed changes
      if (!response.ok) throw new Error("status failed");
      const data = (await response.json()) as SystemStatusResponse;
      setStatus(data);
      setStatusError(false);
<<<<<<< Updated upstream
      setAnnouncement("Status koneksi diperbarui.");
    } catch {
      setStatusError(true);
      setAnnouncement("Gagal memuat status backend.");
    }
  }, [clientTokens]);
=======
      setAnnouncement("Status sistem diperbarui.");
    } catch {
      setStatusError(true);
      setAnnouncement("Gagal memuat ulang status sistem.");
    }
  }, []);
>>>>>>> Stashed changes

  const ensureRecordsFresh = useCallback(async () => {
    setRecordsLoading(true);
    setRecordsError(null);
    try {
<<<<<<< Updated upstream
      const response = await fetch(buildApiUrl("/api/index", clientTokens.serverUrl), {
        cache: "no-store",
      });
=======
      const response = await fetch("/api/index", { cache: "no-store" });
>>>>>>> Stashed changes
      if (!response.ok) throw new Error("index failed");
      const json = (await response.json()) as { records: LocalIndexRecord[] };
      setRecords(json.records);
    } catch {
<<<<<<< Updated upstream
      setRecordsError("Gagal memuat ulang data indeks lokal.");
    } finally {
      setRecordsLoading(false);
    }
  }, [clientTokens.serverUrl]);
=======
      setRecordsError("Gagal memuat ulang data indeks lokal dari /api/index.");
    } finally {
      setRecordsLoading(false);
    }
  }, []);
>>>>>>> Stashed changes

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

<<<<<<< Updated upstream
      const tokenHeaders = buildTokenHeaders(clientTokens);

      try {
        const searchRes = await fetch(buildApiUrl("/api/search", clientTokens.serverUrl), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...tokenHeaders,
          },
=======
      try {
        const searchRes = await fetch("/api/search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
>>>>>>> Stashed changes
          body: JSON.stringify({
            query: effectiveQuery,
            source: effectiveSource,
            limit: settings.resultLimit,
          }),
        });
        const searchJson = await searchRes.json();

        if (!searchRes.ok) {
<<<<<<< Updated upstream
          const message = searchJson.error ?? "Permintaan pencarian ditolak.";
=======
          const message = searchJson.error ?? "Permintaan pencarian ditolak server.";
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
            : `Ditemukan ${typedSearch.results.length} hasil.`,
=======
            : `Ditemukan ${typedSearch.results.length} hasil dalam ${typedSearch.latencyMs} milidetik.`,
>>>>>>> Stashed changes
        );

        if (settings.autoSummarize) {
          setIsChatting(true);
          try {
<<<<<<< Updated upstream
            const chatRes = await fetch(buildApiUrl("/api/chat", clientTokens.serverUrl), {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                ...tokenHeaders,
              },
=======
            const chatRes = await fetch("/api/chat", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
        setSearchError("Tidak dapat terhubung ke backend pencarian.");
=======
        setSearchError("Tidak dapat terhubung ke endpoint /api/search.");
>>>>>>> Stashed changes
        pushLog({
          query: effectiveQuery,
          source: effectiveSource,
          hitCount: 0,
          latencyMs: 0,
          status: "ERROR",
        });
<<<<<<< Updated upstream
=======
        setAnnouncement("Koneksi ke server pencarian gagal.");
>>>>>>> Stashed changes
      } finally {
        setIsSearching(false);
      }
    },
<<<<<<< Updated upstream
    [query, source, settings.resultLimit, settings.autoSummarize, attachment, clientTokens, pushLog],
=======
    [query, source, settings.resultLimit, settings.autoSummarize, attachment, pushLog],
>>>>>>> Stashed changes
  );

  function handleNavigate(section: NavSection) {
    setActiveNav(section);
<<<<<<< Updated upstream
=======
    setMobileMenuOpen(false);
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
    highlightTimerRef.current = window.setTimeout(() => setHighlightedCitation(null), 2400);
=======
    highlightTimerRef.current = window.setTimeout(() => setHighlightedCitation(null), 2600);
>>>>>>> Stashed changes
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

<<<<<<< Updated upstream
=======
  function handleUpdateSettings(next: LycusSettings) {
    writeSettings(next);
    setSourceOverride(null);
  }

  function handleClearLogs() {
    writeLogs([]);
    setAnnouncement("Riwayat pencarian telah dihapus.");
  }

>>>>>>> Stashed changes
  const recentSearches = useMemo(() => {
    const seen = new Set<string>();
    const list: SearchLogEntry[] = [];
    for (const entry of logs) {
      const key = `${entry.source}:${entry.query.toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      list.push(entry);
<<<<<<< Updated upstream
      if (list.length >= 4) break;
=======
      if (list.length >= 5) break;
>>>>>>> Stashed changes
    }
    return list;
  }, [logs]);

<<<<<<< Updated upstream
  const systemOnline = status.online && !statusError;

=======
  const totalDocsFound = useMemo(
    () => logs.reduce((sum, entry) => sum + entry.hitCount, 0),
    [logs],
  );

  const avgResponseMs = useMemo(() => {
    const measured = logs.filter((entry) => entry.latencyMs > 0);
    if (measured.length === 0) return null;
    const sum = measured.reduce((acc, entry) => acc + entry.latencyMs, 0);
    return Math.round(sum / measured.length);
  }, [logs]);

  const capabilities = [
    {
      label: "Local Index",
      ok: status.connectors.localIndex.status === "ACTIVE",
      badge: `${status.localIndexCount} files`,
    },
    {
      label: "GitHub Search",
      ok: status.connectors.github.configured,
      badge: status.connectors.github.configured ? "ACTIVE" : "NEEDS TOKEN",
    },
    {
      label: "Web Browsing",
      ok: status.connectors.web.configured,
      badge: status.connectors.web.configured ? "ACTIVE" : "NEEDS KEY",
    },
    {
      label: "AI Summary",
      ok: status.connectors.aiSummary.configured,
      badge: status.connectors.aiSummary.configured ? "GEMINI" : "FALLBACK",
    },
  ];

  const systemOnline = status.online && !statusError;

  function renderSidebarContent(isMobileSheet: boolean) {
    return (
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-2 border-b border-rule px-4 py-4">
          <div className="flex items-center gap-3">
            <LycusMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold tracking-tight text-ink">
                AI Lycus
              </p>
              <p className="truncate font-mono text-[11px] text-emerald-soft">
                For Mansesi
              </p>
            </div>
          </div>
          {isMobileSheet && (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                mobileMenuTriggerRef.current?.focus();
              }}
              aria-label="Tutup menu navigasi"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-border-ui text-ink-muted hover:text-ink"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          <nav aria-label={isMobileSheet ? "Navigasi seluler" : "Navigasi utama"} className="space-y-5">
            {NAV_GROUPS.map((group) => (
              <div key={group.label}>
                <p className="mb-2 px-2.5 font-mono text-[11px] text-ink-muted">
                  {group.label}
                </p>
                <ul className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = activeNav === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          aria-current={active ? "page" : undefined}
                          onClick={() => handleNavigate(item.id)}
                          className={`flex w-full min-h-[44px] items-center gap-2.5 rounded-md border px-2.5 text-left text-sm transition-colors ${
                            active
                              ? "border-emerald-accent bg-forest font-medium text-ink"
                              : "border-transparent text-ink-secondary hover:border-rule hover:bg-forest-soft/70 hover:text-ink"
                          }`}
                        >
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              active ? "text-emerald-neon" : "text-ink-muted"
                            }`}
                          />
                          <span className="flex-1 truncate">{item.label}</span>
                          {active && (
                            <span
                              className="h-1.5 w-1.5 rounded-sm bg-emerald-neon"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          <div>
            <p className="mb-2 px-2.5 font-mono text-[11px] text-ink-muted">
              RECENT SEARCHES
            </p>
            {recentSearches.length === 0 ? (
              <p className="px-2.5 font-mono text-[11px] leading-relaxed text-ink-muted">
                Belum ada riwayat pencarian.
              </p>
            ) : (
              <ul className="space-y-1">
                {recentSearches.map((entry) => (
                  <li key={entry.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        void runSearch(entry.query, entry.source);
                      }}
                      className="flex w-full min-h-[40px] items-center gap-2 rounded-md px-2.5 text-left text-xs text-ink-secondary transition-colors hover:bg-forest-soft/70 hover:text-ink"
                    >
                      <HistoryIcon className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
                      <span className="min-w-0 flex-1 truncate">{entry.query}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="border-t border-rule p-3">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setLogsOpen(true);
            }}
            className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-md border border-border-ui bg-panel-solid px-3 font-mono text-xs text-ink transition-colors hover:border-emerald-accent hover:bg-forest-soft"
          >
            <LogsIcon className="h-4 w-4 text-emerald-soft" />
            <span>View all logs</span>
          </button>
        </div>
      </div>
    );
  }

  function renderStatusCards() {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 xl:grid-cols-1">
        <section className="rounded-lg border border-border-ui bg-panel p-4">
          <div className="flex items-center gap-3">
            <LycusMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">AI Lycus</p>
              <p className="truncate font-mono text-[11px] text-emerald-soft">
                For Mansesi
              </p>
            </div>
          </div>
          <div className="mt-3 space-y-1.5 border-t border-rule pt-3 font-mono text-[11px]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-ink-muted">MODE</span>
              <span className="text-ink">
                {status.connectors.aiSummary.configured ? "Gemini Live" : "Index Synthesis"}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-ink-muted">NODE</span>
              <span className="text-emerald-soft">{status.node}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-ink-muted">STATUS</span>
              <span className={systemOnline ? "text-emerald-neon" : "text-[#f8b4b4]"}>
                {systemOnline ? "ONLINE" : "DEGRADED"}
              </span>
            </div>
          </div>
        </section>

        <section className="rounded-lg border border-border-ui bg-panel p-4">
          <h2 className="font-mono text-[11px] font-medium text-ink-muted">
            CAPABILITIES
          </h2>
          <ul className="mt-3 space-y-2.5">
            {capabilities.map((cap) => (
              <li
                key={cap.label}
                className="flex items-center justify-between gap-2 text-xs"
              >
                <span className="flex items-center gap-2 text-ink">
                  {cap.ok ? (
                    <CheckIcon className="h-3.5 w-3.5 shrink-0 text-emerald-neon" />
                  ) : (
                    <AlertIcon className="h-3.5 w-3.5 shrink-0 text-[#fcd34d]" />
                  )}
                  <span>{cap.label}</span>
                </span>
                <span
                  className={`shrink-0 rounded border px-1.5 py-0.5 font-mono text-[11px] ${
                    cap.ok
                      ? "border-border-ui text-emerald-soft"
                      : "border-rule text-[#fcd34d]"
                  }`}
                >
                  {cap.badge}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="status-activity" className="rounded-lg border border-border-ui bg-panel p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-mono text-[11px] font-medium text-ink-muted">
              ACTIVITY
            </h2>
            <ActivityIcon className="h-4 w-4 text-emerald-soft" />
          </div>
          <dl className="mt-3 grid grid-cols-3 gap-2 border-b border-rule pb-3">
            <div>
              <dt className="font-mono text-[11px] text-ink-muted">Searches</dt>
              <dd className="mt-0.5 font-mono text-base font-semibold text-ink">
                {logs.length}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-ink-muted">Docs Hit</dt>
              <dd className="mt-0.5 font-mono text-base font-semibold text-emerald-soft">
                {totalDocsFound}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-ink-muted">Avg ms</dt>
              <dd className="mt-0.5 font-mono text-base font-semibold text-ink">
                {avgResponseMs !== null ? `${avgResponseMs}` : "--"}
              </dd>
            </div>
          </dl>
          <p className="mt-2.5 font-mono text-[11px] text-ink-muted">
            Waktu respons per pencarian (ms)
          </p>
          <ActivityChart logs={logs} />
        </section>
      </div>
    );
  }

>>>>>>> Stashed changes
  return (
    <div className="relative min-h-dvh">
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>

      <div aria-live="polite" className="sr-only">
        {announcement}
      </div>

<<<<<<< Updated upstream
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
=======
      {/* Low-contrast background watermark behind foreground content */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden select-none"
      >
        <span className="font-mono text-[clamp(7rem,22vw,18rem)] font-bold tracking-[0.22em] text-emerald-accent/[0.035]">
          LYCUS
        </span>
      </div>

      <div className="relative z-10 flex min-h-dvh flex-col lg:grid lg:grid-cols-[248px_minmax(0,1fr)] xl:grid-cols-[248px_minmax(0,1fr)_288px]">
        {/* Desktop Left Sidebar (Glass surface #1 per R-10) */}
        <aside className="hidden border-r border-rule lycus-glass lg:sticky lg:top-0 lg:block lg:h-dvh">
          {renderSidebarContent(false)}
        </aside>

        {/* Mobile / Tablet Slide-over Sidebar */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-50 flex lg:hidden"
            role="presentation"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setMobileMenuOpen(false);
                mobileMenuTriggerRef.current?.focus();
              }
            }}
          >
            <div className="fixed inset-0 bg-[#020503]/80" aria-hidden="true" />
            <div
              ref={mobileDrawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi AI Lycus"
              className="relative z-10 h-full w-72 max-w-[85vw] border-r border-emerald-accent bg-panel-solid shadow-2xl"
            >
              {renderSidebarContent(true)}
            </div>
          </div>
        )}

        {/* Center Main Workspace */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 border-b border-rule bg-canvas/95 px-4 py-2.5 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 font-mono text-[11px] text-ink-muted">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`inline-block h-2 w-2 rounded-sm ${
                    systemOnline ? "bg-emerald-neon" : "bg-[#f8b4b4]"
                  }`}
                />
                <span>
                  SYSTEM STATUS:{" "}
                  <strong className={systemOnline ? "text-emerald-soft" : "text-[#f8b4b4]"}>
                    {systemOnline ? "ONLINE" : "OFFLINE"}
                  </strong>
                </span>
              </div>
              <div className="hidden items-center gap-4 sm:flex">
                <span>OPERATOR: MANSESI</span>
                <span>NODE: {status.node}</span>
              </div>
              <span className="sm:hidden">MANSESI · {status.node}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                ref={mobileMenuTriggerRef}
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-expanded={mobileMenuOpen}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md border border-border-ui bg-panel px-3 font-mono text-xs text-ink lg:hidden"
              >
                <MenuIcon className="h-4 w-4" />
                <span>Menu</span>
              </button>

              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Buka pencarian cepat AI Lycus (Command K)"
                className="flex min-h-[44px] min-w-0 flex-1 items-center justify-between gap-3 rounded-lg border border-border-ui bg-panel px-3.5 text-left transition-colors hover:border-emerald-accent"
              >
                <span className="flex min-w-0 items-center gap-2.5 text-ink-muted">
                  <SearchIcon className="h-4 w-4 shrink-0 text-emerald-soft" />
                  <span className="truncate font-mono text-xs sm:hidden">
                    Search Lycus...
                  </span>
                  <span className="hidden truncate font-mono text-sm sm:inline">
                    Search AI Lycus...
                  </span>
                </span>
                <kbd className="hidden shrink-0 rounded border border-border-ui bg-canvas px-2 py-0.5 font-mono text-[11px] text-emerald-soft sm:inline-block">
                  ⌘ K
                </kbd>
              </button>

              <a
                href="#status-panel"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-md border border-rule bg-panel px-3 font-mono text-[11px] text-ink-secondary hover:border-emerald-accent hover:text-ink xl:hidden"
              >
                Status
              </a>
>>>>>>> Stashed changes
            </div>
          </header>

          <main
            id="main-content"
            tabIndex={-1}
<<<<<<< Updated upstream
            className="mx-auto w-full max-w-4xl flex-1 px-4 pb-28 pt-5 focus:outline-none sm:px-6 lg:px-10 lg:pb-14 lg:pt-8"
=======
            className="mx-auto w-full max-w-4xl flex-1 px-4 py-6 focus:outline-none sm:px-6 sm:py-8"
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
                clientTokens={clientTokens}
                onOpenTokens={() => handleNavigate("settings")}
=======
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
                clientTokens={clientTokens}
                onOpenTokens={() => handleNavigate("settings")}
=======
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
              <AccessTokensView
                settings={settings}
                onUpdateSettings={(next) => {
                  writeSettings(next);
                  setSourceOverride(null);
                }}
                clientTokens={clientTokens}
                onUpdateTokens={writeTokens}
=======
              <SettingsView
                settings={settings}
                onUpdateSettings={handleUpdateSettings}
>>>>>>> Stashed changes
                status={status}
                onRefreshStatus={refreshStatus}
                logCount={logs.length}
                onOpenLogs={() => setLogsOpen(true)}
<<<<<<< Updated upstream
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
=======
                onClearLogs={handleClearLogs}
              />
            )}

            <section
              id="status-panel"
              aria-label="Status sistem dan aktivitas"
              className="mt-8 border-t border-rule pt-6 xl:hidden"
            >
              <p className="mb-3 font-mono text-[11px] text-ink-muted">
                SYSTEM &amp; ACTIVITY
              </p>
              {renderStatusCards()}
            </section>
          </main>

          <footer className="border-t border-rule px-4 py-3 font-mono text-[11px] text-ink-muted sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>AI Lycus · Ruang kerja pribadi Mansesi</span>
              <span>Indeks lokal: {status.localIndexCount} entri (data/files-index.json)</span>
            </div>
          </footer>
        </div>

        {/* Desktop Right Status Rail (solid matte cards per R-10) */}
        <aside
          aria-label="Panel status AI Lycus"
          className="hidden border-l border-rule bg-canvas-elevated/90 p-4 xl:sticky xl:top-0 xl:block xl:h-dvh xl:overflow-y-auto"
        >
          {renderStatusCards()}
        </aside>
      </div>
>>>>>>> Stashed changes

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
<<<<<<< Updated upstream
        onClearLogs={() => {
          writeLogs([]);
          setAnnouncement("Riwayat log dihapus.");
        }}
=======
        onClearLogs={handleClearLogs}
>>>>>>> Stashed changes
      />
    </div>
  );
}
