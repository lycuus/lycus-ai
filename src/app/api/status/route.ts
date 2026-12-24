import { handleCorsPreflight, jsonWithCors } from "@/lib/cors";
import { resolveRequestTokens } from "@/lib/env";
import { getGitHubConnectorState } from "@/lib/github-connector";
import { getLocalIndexStats } from "@/lib/local-index";
import { getWebConnectorState } from "@/lib/web-connector";
import type { SystemStatusResponse } from "@/types/lycus";

export const dynamic = "force-dynamic";

export function OPTIONS(request: Request) {
  return handleCorsPreflight(request);
}

export async function GET(request: Request) {
  const resolved = resolveRequestTokens(request);
  const stats = getLocalIndexStats();

  const body: SystemStatusResponse = {
    online: true,
    operator: "MANSESI",
    node: "LYCUS.CORE",
    localIndexCount: stats.total,
    localIndexSampleCount: stats.sampleCount,
    connectors: {
      localIndex: {
        configured: true,
        status: "ACTIVE",
        message: `${stats.total} entri metadata siap dicari.`,
        itemCount: stats.total,
      },
      github: getGitHubConnectorState(
        resolved.sources.github === "CLIENT_OVERRIDE" ? resolved.githubToken : undefined,
      ),
      web: getWebConnectorState(
        resolved.sources.search === "CLIENT_OVERRIDE" ? resolved.searchApiKey : undefined,
      ),
      aiSummary: {
        configured: Boolean(resolved.geminiApiKey),
        mode: resolved.geminiApiKey ? "GEMINI" : "INDEX_FALLBACK",
        model: resolved.geminiModel,
      },
    },
    checkedAt: new Date().toISOString(),
  };

  return jsonWithCors(request, body);
}
