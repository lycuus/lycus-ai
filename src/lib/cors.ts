import { NextResponse } from "next/server";

const DEFAULT_ALLOWED_ORIGINS = new Set([
  "capacitor://localhost",
  "https://localhost",
  "http://localhost",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false;
  if (DEFAULT_ALLOWED_ORIGINS.has(origin)) return true;
  const extra = (process.env.ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  return extra.includes(origin);
}

export function getCorsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get("origin");
  if (!isAllowedOrigin(origin)) return {};
  return {
    "Access-Control-Allow-Origin": origin as string,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers":
      "Content-Type, X-Lycus-Gemini-Key, X-Lycus-GitHub-Token, X-Lycus-Search-Key",
    Vary: "Origin",
  };
}

export function handleCorsPreflight(request: Request) {
  return new NextResponse(null, {
    status: 204,
    headers: getCorsHeaders(request),
  });
}

export function jsonWithCors<T>(request: Request, body: T, init?: ResponseInit) {
  const headers = new Headers(init?.headers);
  const cors = getCorsHeaders(request);
  Object.entries(cors).forEach(([key, value]) => headers.set(key, value));
  return NextResponse.json(body, { ...init, headers });
}
