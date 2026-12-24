<<<<<<< Updated upstream
import { handleCorsPreflight, jsonWithCors } from "@/lib/cors";
import { resolveRequestTokens } from "@/lib/env";
=======
import { NextResponse } from "next/server";
import { getServerEnv } from "@/lib/env";
>>>>>>> Stashed changes
import { getGitHubConnectorState } from "@/lib/github-connector";
import { getLocalIndexStats } from "@/lib/local-index";
import { getWebConnectorState } from "@/lib/web-connector";
import type { SystemStatusResponse } from "@/types/lycus";

export const dynamic = "force-dynamic";

<<<<<<< Updated upstream
export function OPTIONS(request: Request) {
  return handleCorsPreflight(request);
}

export async function GET(request: Request) {
  const resolved = resolveRequestTokens(request);
=======
export async function GET() {
  const env = getServerEnv();
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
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
=======
      github: getGitHubConnectorState(),
      web: getWebConnectorState(),
      aiSummary: {
        configured: Boolean(env.geminiApiKey),
        mode: env.geminiApiKey ? "GEMINI" : "INDEX_FALLBACK",
        model: env.geminiModel,
>>>>>>> Stashed changes
      },
    },
    checkedAt: new Date().toISOString(),
  };

<<<<<<< Updated upstream
  return jsonWithCors(request, body);
=======
  return NextResponse.json(body);
>>>>>>> Stashed changes
}
