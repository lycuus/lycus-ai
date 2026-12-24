<<<<<<< Updated upstream
import { synthesizeChatResponse } from "@/lib/chat-synthesizer";
import { handleCorsPreflight, jsonWithCors } from "@/lib/cors";
import { resolveRequestTokens } from "@/lib/env";
=======
import { NextResponse } from "next/server";
import { synthesizeChatResponse } from "@/lib/chat-synthesizer";
>>>>>>> Stashed changes
import { parseAttachment, parseQuery, parseSearchResultsContext } from "@/lib/validators";

export const dynamic = "force-dynamic";

<<<<<<< Updated upstream
export function OPTIONS(request: Request) {
  return handleCorsPreflight(request);
}

=======
>>>>>>> Stashed changes
export async function POST(request: Request) {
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

  const query = parseQuery(body.query, 500);
  if (!query) {
<<<<<<< Updated upstream
    return jsonWithCors(request, { error: "Pertanyaan tidak boleh kosong." }, { status: 400 });
  }

  const resolved = resolveRequestTokens(request);
=======
    return NextResponse.json(
      { error: "Pertanyaan tidak boleh kosong." },
      { status: 400 },
    );
  }

>>>>>>> Stashed changes
  const results = parseSearchResultsContext(body.results);
  const attachment = parseAttachment(body.attachment);

  const response = await synthesizeChatResponse({
    query,
    results,
    attachment,
<<<<<<< Updated upstream
    geminiKeyOverride: resolved.sources.gemini === "CLIENT_OVERRIDE" ? resolved.geminiApiKey : undefined,
  });

  return jsonWithCors(request, response);
=======
  });

  return NextResponse.json(response);
>>>>>>> Stashed changes
}
