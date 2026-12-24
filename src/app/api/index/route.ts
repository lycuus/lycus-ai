<<<<<<< Updated upstream
import { handleCorsPreflight, jsonWithCors } from "@/lib/cors";
=======
import { NextResponse } from "next/server";
>>>>>>> Stashed changes
import { getLocalIndexRecords, getLocalIndexStats } from "@/lib/local-index";

export const dynamic = "force-dynamic";

<<<<<<< Updated upstream
export function OPTIONS(request: Request) {
  return handleCorsPreflight(request);
}

export async function GET(request: Request) {
  const records = getLocalIndexRecords();
  const stats = getLocalIndexStats();
  return jsonWithCors(request, {
=======
export async function GET() {
  const records = getLocalIndexRecords();
  const stats = getLocalIndexStats();
  return NextResponse.json({
>>>>>>> Stashed changes
    records,
    total: stats.total,
    sampleCount: stats.sampleCount,
  });
}
