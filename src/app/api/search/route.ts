import { NextResponse } from "next/server";
import { getGitHubConnectorState, searchGitHub } from "@/lib/github-connector";
import { getLocalIndexStats, searchLocalIndex } from "@/lib/local-index";
import { parseLimit, parseQuery, parseSearchSource } from "@/lib/validators";
import { getWebConnectorState, searchWeb } from "@/lib/web-connector";
import type { SearchResponse, SearchResult } from "@/types/lycus";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const startedAt = Date.now();
  let body: Record<string, unknown>;

  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object") {
      return NextResponse.json({ error: "Payload JSON tidak valid." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Body request harus berupa JSON." }, { status: 400 });
  }

  const query = parseQuery(body.query);
  const source = parseSearchSource(body.source);
  const limit = parseLimit(body.limit, 10);

  if (!query) {
    return NextResponse.json(
      { error: "Masukkan kata kunci pencarian terlebih dahulu." },
      { status: 400 },
    );
  }

  const stats = getLocalIndexStats();
  const warnings: string[] = [];
  const collected: SearchResult[] = [];

  let localState = {
    configured: true,
    status: "ACTIVE" as const,
    message: `${stats.total} entri metadata tersedia.`,
    itemCount: 0,
  };
  let githubState = getGitHubConnectorState();
  let webState = getWebConnectorState();

  const shouldSearchLocal = source === "ALL" || source === "LOCAL_INDEX";
  const shouldSearchGitHub = source === "ALL" || source === "GITHUB";
  const shouldSearchWeb = source === "ALL" || source === "WEB";

  const [localResults, githubOutput, webOutput] = await Promise.all([
    Promise.resolve(shouldSearchLocal ? searchLocalIndex(query, limit) : []),
    shouldSearchGitHub ? searchGitHub(query, Math.min(limit, 6)) : Promise.resolve(null),
    shouldSearchWeb ? searchWeb(query, Math.min(limit, 6)) : Promise.resolve(null),
  ]);

  if (shouldSearchLocal) {
    collected.push(...localResults);
    localState = {
      ...localState,
      itemCount: localResults.length,
    };
  }

  if (githubOutput) {
    collected.push(...githubOutput.results);
    githubState = githubOutput.state;
    if (githubOutput.warning) warnings.push(githubOutput.warning);
  }

  if (webOutput) {
    collected.push(...webOutput.results);
    webState = webOutput.state;
    if (webOutput.warning) warnings.push(webOutput.warning);
  }

  const merged = collected
    .sort((a, b) => b.score - a.score || b.date.localeCompare(a.date))
    .slice(0, limit);

  const response: SearchResponse = {
    query,
    source,
    results: merged,
    latencyMs: Math.max(1, Date.now() - startedAt),
    warnings,
    connectors: {
      localIndex: localState,
      github: githubState,
      web: webState,
    },
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(response);
}
