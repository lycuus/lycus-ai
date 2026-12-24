import { NextResponse } from "next/server";
import { getLocalIndexRecords, getLocalIndexStats } from "@/lib/local-index";

export const dynamic = "force-dynamic";

export async function GET() {
  const records = getLocalIndexRecords();
  const stats = getLocalIndexStats();
  return NextResponse.json({
    records,
    total: stats.total,
    sampleCount: stats.sampleCount,
  });
}
