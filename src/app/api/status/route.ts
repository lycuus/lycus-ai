import { NextResponse } from "next/server";
import { getServerEnv } from "@/lib/env";
import { getGitHubConnectorState } from "@/lib/github-connector";
import { getLocalIndexStats } from "@/lib/local-index";
import { getWebConnectorState } from "@/lib/web-connector";
import type { SystemStatusResponse } from "@/types/lycus";

export const dynamic = "force-dynamic";

export async function GET() {
  const env = getServerEnv();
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
      github: getGitHubConnectorState(),
      web: getWebConnectorState(),
      aiSummary: {
        configured: Boolean(env.geminiApiKey),
        mode: env.geminiApiKey ? "GEMINI" : "INDEX_FALLBACK",
        model: env.geminiModel,
      },
    },
    checkedAt: new Date().toISOString(),
  };

  return NextResponse.json(body);
}
