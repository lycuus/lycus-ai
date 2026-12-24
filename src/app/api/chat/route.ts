import { NextResponse } from "next/server";
import { synthesizeChatResponse } from "@/lib/chat-synthesizer";
import { parseAttachment, parseQuery, parseSearchResultsContext } from "@/lib/validators";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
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

  const query = parseQuery(body.query, 500);
  if (!query) {
    return NextResponse.json(
      { error: "Pertanyaan tidak boleh kosong." },
      { status: 400 },
    );
  }

  const results = parseSearchResultsContext(body.results);
  const attachment = parseAttachment(body.attachment);

  const response = await synthesizeChatResponse({
    query,
    results,
    attachment,
  });

  return NextResponse.json(response);
}
