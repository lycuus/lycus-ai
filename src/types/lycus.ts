export type SearchSource = "ALL" | "LOCAL_INDEX" | "GITHUB" | "WEB";
export type ConcreteSource = Exclude<SearchSource, "ALL">;
export type NavSection = "home" | "file-index" | "github" | "web" | "settings";

export interface LocalIndexRecord {
  id: string;
  title: string;
  path: string;
  url: string | null;
  fileType: string;
  category: string;
  updatedAt: string;
  sizeLabel?: string;
  tags: string[];
  summary: string;
  excerpt?: string;
  sample?: boolean;
}

export interface SearchResult {
  id: string;
  title: string;
  source: ConcreteSource;
  score: number;
  path: string;
  url: string | null;
  date: string;
  summary: string;
  excerpt?: string;
  tags: string[];
  fileType?: string;
  sizeLabel?: string;
  sample?: boolean;
}

export interface ConnectorState {
  configured: boolean;
  status: "ACTIVE" | "NEEDS_KEY" | "ERROR";
  message: string;
  itemCount?: number;
}

export interface SearchResponse {
  query: string;
  source: SearchSource;
  results: SearchResult[];
  latencyMs: number;
  warnings: string[];
  connectors: {
    localIndex: ConnectorState;
    github: ConnectorState;
    web: ConnectorState;
  };
  timestamp: string;
}

export interface ChatAttachment {
  name: string;
  type: string;
  size: number;
  textContent?: string;
}

export interface ChatCitation {
  index: number;
  id: string;
  title: string;
  source: ConcreteSource;
  path: string;
  url: string | null;
  score: number;
}

export interface ChatResponse {
  status: "OK" | "NO_MATCH";
  mode: "GEMINI" | "INDEX_FALLBACK";
  model: string | null;
  answer: string;
  citations: ChatCitation[];
  warning?: string;
  latencyMs: number;
}

export interface SystemStatusResponse {
  online: boolean;
  operator: "MANSESI";
  node: "LYCUS.CORE";
  localIndexCount: number;
  localIndexSampleCount: number;
  connectors: {
    localIndex: ConnectorState;
    github: ConnectorState;
    web: ConnectorState;
    aiSummary: {
      configured: boolean;
      mode: "GEMINI" | "INDEX_FALLBACK";
      model: string;
    };
  };
  checkedAt: string;
}

export interface SearchLogEntry {
  id: string;
  timestamp: string;
  query: string;
  source: SearchSource;
  hitCount: number;
  latencyMs: number;
  status: "OK" | "NO_MATCH" | "ERROR";
}

export interface LycusSettings {
  defaultSource: SearchSource;
  resultLimit: number;
  autoSummarize: boolean;
}
<<<<<<< Updated upstream

export interface ClientTokens {
  serverUrl: string;
  geminiApiKey: string;
  githubToken: string;
  searchApiKey: string;
}

export type ConnectionTarget = "server" | "gemini" | "github" | "web";

export interface ConnectionTestResult {
  target: ConnectionTarget;
  ok: boolean;
  status: "ACTIVE" | "NEEDS_KEY" | "INVALID" | "ERROR";
  source: "SERVER_ENV" | "CLIENT_OVERRIDE" | "NONE";
  message: string;
  latencyMs: number;
}
=======
>>>>>>> Stashed changes
