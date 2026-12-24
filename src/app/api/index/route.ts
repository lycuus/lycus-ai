import { handleCorsPreflight, jsonWithCors } from "@/lib/cors";
import { getLocalIndexRecords, getLocalIndexStats } from "@/lib/local-index";

export const dynamic = "force-dynamic";

export function OPTIONS(request: Request) {
  return handleCorsPreflight(request);
}

export async function GET(request: Request) {
  const records = getLocalIndexRecords();
  const stats = getLocalIndexStats();
  return jsonWithCors(request, {
    records,
    total: stats.total,
    sampleCount: stats.sampleCount,
  });
}
