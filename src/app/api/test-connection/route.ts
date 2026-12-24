import { handleCorsPreflight, jsonWithCors } from "@/lib/cors";
import { resolveRequestTokens } from "@/lib/env";
import type { ConnectionTestResult } from "@/types/lycus";

export const dynamic = "force-dynamic";

export function OPTIONS(request: Request) {
  return handleCorsPreflight(request);
}

async function testGemini(apiKey: string, model: string, source: ConnectionTestResult["source"]): Promise<ConnectionTestResult> {
  const startedAt = Date.now();
  if (!apiKey) {
    return {
      target: "gemini",
      ok: false,
      status: "NEEDS_KEY",
      source: "NONE",
      message: "GEMINI_API_KEY belum diset di server maupun perangkat.",
      latencyMs: Math.max(1, Date.now() - startedAt),
    };
  }
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}`,
      {
        headers: { "x-goog-api-key": apiKey },
        signal: AbortSignal.timeout(8000),
        cache: "no-store",
      },
    );
    const latencyMs = Math.max(1, Date.now() - startedAt);
    if (response.ok) {
      return {
        target: "gemini",
        ok: true,
        status: "ACTIVE",
        source,
        message: `Model ${model} dapat diakses (${latencyMs} ms).`,
        latencyMs,
      };
    }
    return {
      target: "gemini",
      ok: false,
      status: response.status === 400 || response.status === 401 || response.status === 403 ? "INVALID" : "ERROR",
      source,
      message: `Gemini API menolak permintaan (HTTP ${response.status}).`,
      latencyMs,
    };
  } catch {
    return {
      target: "gemini",
      ok: false,
      status: "ERROR",
      source,
      message: "Gagal menghubungi Gemini API dari server.",
      latencyMs: Math.max(1, Date.now() - startedAt),
    };
  }
}

async function testGitHub(token: string, source: ConnectionTestResult["source"]): Promise<ConnectionTestResult> {
  const startedAt = Date.now();
  if (!token) {
    return {
      target: "github",
      ok: false,
      status: "NEEDS_KEY",
      source: "NONE",
      message: "GITHUB_TOKEN belum diset di server maupun perangkat.",
      latencyMs: Math.max(1, Date.now() - startedAt),
    };
  }
  try {
    const response = await fetch("https://api.github.com/rate_limit", {
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "ai-lycus-mansesi",
      },
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    const latencyMs = Math.max(1, Date.now() - startedAt);
    if (response.ok) {
      const remaining = response.headers.get("x-ratelimit-remaining");
      return {
        target: "github",
        ok: true,
        status: "ACTIVE",
        source,
        message: remaining
          ? `Token GitHub valid, sisa kuota ${remaining} req (${latencyMs} ms).`
          : `Token GitHub valid (${latencyMs} ms).`,
        latencyMs,
      };
    }
    return {
      target: "github",
      ok: false,
      status: response.status === 401 ? "INVALID" : "ERROR",
      source,
      message: `GitHub API mengembalikan HTTP ${response.status}.`,
      latencyMs,
    };
  } catch {
    return {
      target: "github",
      ok: false,
      status: "ERROR",
      source,
      message: "Gagal menghubungi GitHub API dari server.",
      latencyMs: Math.max(1, Date.now() - startedAt),
    };
  }
}

async function testWebSearch(
  apiKey: string,
  provider: "tavily" | "serper" | "brave",
  source: ConnectionTestResult["source"],
): Promise<ConnectionTestResult> {
  const startedAt = Date.now();
  if (!apiKey) {
    return {
      target: "web",
      ok: false,
      status: "NEEDS_KEY",
      source: "NONE",
      message: `SEARCH_API_KEY belum diset (provider: ${provider}).`,
      latencyMs: Math.max(1, Date.now() - startedAt),
    };
  }
  try {
    let response: Response;
    if (provider === "serper") {
      response = await fetch("https://google.serper.dev/search", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-API-KEY": apiKey },
        body: JSON.stringify({ q: "vercel", num: 1 }),
        signal: AbortSignal.timeout(8000),
        cache: "no-store",
      });
    } else if (provider === "brave") {
      response = await fetch("https://api.search.brave.com/res/v1/web/search?q=vercel&count=1", {
        headers: { Accept: "application/json", "X-Subscription-Token": apiKey },
        signal: AbortSignal.timeout(8000),
        cache: "no-store",
      });
    } else {
      response = await fetch("https://api.tavily.com/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ api_key: apiKey, query: "vercel", max_results: 1 }),
        signal: AbortSignal.timeout(8000),
        cache: "no-store",
      });
    }
    const latencyMs = Math.max(1, Date.now() - startedAt);
    if (response.ok) {
      return {
        target: "web",
        ok: true,
        status: "ACTIVE",
        source,
        message: `Provider ${provider} aktif (${latencyMs} ms).`,
        latencyMs,
      };
    }
    return {
      target: "web",
      ok: false,
      status: response.status === 401 || response.status === 403 ? "INVALID" : "ERROR",
      source,
      message: `Provider ${provider} mengembalikan HTTP ${response.status}.`,
      latencyMs,
    };
  } catch {
    return {
      target: "web",
      ok: false,
      status: "ERROR",
      source,
      message: `Gagal menghubungi provider ${provider}.`,
      latencyMs: Math.max(1, Date.now() - startedAt),
    };
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object") {
      return jsonWithCors(request, { error: "Payload JSON tidak valid." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonWithCors(request, { error: "Body request harus berupa JSON." }, { status: 400 });
  }

  const target = typeof body.target === "string" ? body.target.toLowerCase() : "";
  const resolved = resolveRequestTokens(request);

  if (target === "gemini") {
    return jsonWithCors(
      request,
      await testGemini(resolved.geminiApiKey, resolved.geminiModel, resolved.sources.gemini),
    );
  }
  if (target === "github") {
    return jsonWithCors(
      request,
      await testGitHub(resolved.githubToken, resolved.sources.github),
    );
  }
  if (target === "web") {
    return jsonWithCors(
      request,
      await testWebSearch(resolved.searchApiKey, resolved.searchProvider, resolved.sources.search),
    );
  }

  return jsonWithCors(
    request,
    { error: "Target uji koneksi harus gemini, github, atau web." },
    { status: 400 },
  );
}
