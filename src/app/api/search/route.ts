<<<<<<< Updated upstream
import { handleCorsPreflight, jsonWithCors } from "@/lib/cors";
import { resolveRequestTokens } from "@/lib/env";
=======
import { NextResponse } from "next/server";
>>>>>>> Stashed changes
import { getGitHubConnectorState, searchGitHub } from "@/lib/github-connector";
import { getLocalIndexStats, searchLocalIndex } from "@/lib/local-index";
import { parseLimit, parseQuery, parseSearchSource } from "@/lib/validators";
import { getWebConnectorState, searchWeb } from "@/lib/web-connector";
import type { SearchResponse, SearchResult } from "@/types/lycus";

export const dynamic = "force-dynamic";

<<<<<<< Updated upstream
export function OPTIONS(request: Request) {
  return handleCorsPreflight(request);
}

=======
>>>>>>> Stashed changes
export async function POST(request: Request) {
  const startedAt = Date.now();
  let body: Record<string, unknown>;

  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object") {
<<<<<<< Updated upstream
      return jsonWithCors(request, { error: "Payload JSON tidak valid." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonWithCors(request, { error: "Body request harus berupa JSON." }, { status: 400 });
=======
      return NextResponse.json({ error: "Payload JSON tidak valid." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Body request harus berupa JSON." }, { status: 400 });
>>>>>>> Stashed changes
  }

  const query = parseQuery(body.query);
  const source = parseSearchSource(body.source);
  const limit = parseLimit(body.limit, 10);

  if (!query) {
<<<<<<< Updated upstream
    return jsonWithCors(
      request,
=======
    return NextResponse.json(
>>>>>>> Stashed changes
      { error: "Masukkan kata kunci pencarian terlebih dahulu." },
      { status: 400 },
    );
  }

<<<<<<< Updated upstream
  const resolved = resolveRequestTokens(request);
  const ghOverride = resolved.sources.github === "CLIENT_OVERRIDE" ? resolved.githubToken : undefined;
  const webOverride = resolved.sources.search === "CLIENT_OVERRIDE" ? resolved.searchApiKey : undefined;

=======
>>>>>>> Stashed changes
  const stats = getLocalIndexStats();
  const warnings: string[] = [];
  const collected: SearchResult[] = [];

  let localState = {
    configured: true,
    status: "ACTIVE" as const,
    message: `${stats.total} entri metadata tersedia.`,
    itemCount: 0,
  };
<<<<<<< Updated upstream
  let githubState = getGitHubConnectorState(ghOverride);
  let webState = getWebConnectorState(webOverride);
=======
  let githubState = getGitHubConnectorState();
  let webState = getWebConnectorState();
>>>>>>> Stashed changes

  const shouldSearchLocal = source === "ALL" || source === "LOCAL_INDEX";
  const shouldSearchGitHub = source === "ALL" || source === "GITHUB";
  const shouldSearchWeb = source === "ALL" || source === "WEB";

  const [localResults, githubOutput, webOutput] = await Promise.all([
    Promise.resolve(shouldSearchLocal ? searchLocalIndex(query, limit) : []),
<<<<<<< Updated upstream
    shouldSearchGitHub ? searchGitHub(query, Math.min(limit, 6), ghOverride) : Promise.resolve(null),
    shouldSearchWeb ? searchWeb(query, Math.min(limit, 6), webOverride) : Promise.resolve(null),
=======
    shouldSearchGitHub ? searchGitHub(query, Math.min(limit, 6)) : Promise.resolve(null),
    shouldSearchWeb ? searchWeb(query, Math.min(limit, 6)) : Promise.resolve(null),
>>>>>>> Stashed changes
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

<<<<<<< Updated upstream
  return jsonWithCors(request, response);
=======
  return NextResponse.json(response);
>>>>>>> Stashed changes
}
