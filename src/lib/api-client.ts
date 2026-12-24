import type { ClientTokens, ConnectionTarget, ConnectionTestResult } from "@/types/lycus";

export function normalizeServerUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:") {
      return `${parsed.origin}${parsed.pathname}`.replace(/\/+$/, "");
    }
    const isLocalHost =
      parsed.hostname === "localhost" ||
      parsed.hostname === "127.0.0.1" ||
      parsed.hostname === "10.0.2.2";
    if (parsed.protocol === "http:" && isLocalHost) {
      return `${parsed.origin}${parsed.pathname}`.replace(/\/+$/, "");
    }
    return "";
  } catch {
    return "";
  }
}

export function buildApiUrl(path: string, serverUrl: string): string {
  const base = normalizeServerUrl(serverUrl);
  return base ? `${base}${path}` : path;
}

export function buildTokenHeaders(tokens: ClientTokens): Record<string, string> {
  const headers: Record<string, string> = {};
  if (tokens.geminiApiKey.trim()) {
    headers["X-Lycus-Gemini-Key"] = tokens.geminiApiKey.trim();
  }
  if (tokens.githubToken.trim()) {
    headers["X-Lycus-GitHub-Token"] = tokens.githubToken.trim();
  }
  if (tokens.searchApiKey.trim()) {
    headers["X-Lycus-Search-Key"] = tokens.searchApiKey.trim();
  }
  return headers;
}

export async function testServerConnection(
  serverUrl: string,
): Promise<ConnectionTestResult> {
  const startedAt = Date.now();
  const trimmed = serverUrl.trim();
  if (trimmed && !normalizeServerUrl(trimmed)) {
    return {
      target: "server",
      ok: false,
      status: "INVALID",
      source: "CLIENT_OVERRIDE",
      message: "Gunakan URL https:// (atau http://localhost / 10.0.2.2 untuk uji lokal).",
      latencyMs: Math.max(1, Date.now() - startedAt),
    };
  }

  try {
    const endpoint = buildApiUrl("/api/status", trimmed);
    const response = await fetch(endpoint, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    const latencyMs = Math.max(1, Date.now() - startedAt);
    if (!response.ok) {
      return {
        target: "server",
        ok: false,
        status: "ERROR",
        source: trimmed ? "CLIENT_OVERRIDE" : "SERVER_ENV",
        message: `Endpoint status mengembalikan HTTP ${response.status}.`,
        latencyMs,
      };
    }
    const data = (await response.json()) as { online?: boolean; node?: string };
    return {
      target: "server",
      ok: Boolean(data.online),
      status: data.online ? "ACTIVE" : "ERROR",
      source: trimmed ? "CLIENT_OVERRIDE" : "SERVER_ENV",
      message: data.online
        ? `Terhubung ke ${data.node ?? "AI Lycus"} (${latencyMs} ms).`
        : "Respons server tidak menandakan status online.",
      latencyMs,
    };
  } catch {
    return {
      target: "server",
      ok: false,
      status: "ERROR",
      source: trimmed ? "CLIENT_OVERRIDE" : "SERVER_ENV",
      message: trimmed
        ? "Gagal menjangkau SERVER_URL. Periksa domain atau konfigurasi ALLOWED_ORIGINS di Vercel."
        : "Gagal menjangkau backend lokal.",
      latencyMs: Math.max(1, Date.now() - startedAt),
    };
  }
}

export async function testProviderConnection(
  target: Exclude<ConnectionTarget, "server">,
  tokens: ClientTokens,
): Promise<ConnectionTestResult> {
  const endpoint = buildApiUrl("/api/test-connection", tokens.serverUrl);
  const startedAt = Date.now();
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...buildTokenHeaders(tokens),
      },
      body: JSON.stringify({ target }),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    const json = (await response.json()) as ConnectionTestResult & { error?: string };
    if (!response.ok) {
      return {
        target,
        ok: false,
        status: "ERROR",
        source: "NONE",
        message: json.error ?? `Gagal menguji koneksi (HTTP ${response.status}).`,
        latencyMs: Math.max(1, Date.now() - startedAt),
      };
    }
    return json;
  } catch {
    return {
      target,
      ok: false,
      status: "ERROR",
      source: "NONE",
      message: "Gagal menghubungi endpoint /api/test-connection.",
      latencyMs: Math.max(1, Date.now() - startedAt),
    };
  }
}
