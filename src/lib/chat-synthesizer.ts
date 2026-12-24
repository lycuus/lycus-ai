import { getServerEnv } from "@/lib/env";
import type { ChatAttachment, ChatCitation, ChatResponse, SearchResult } from "@/types/lycus";

interface SynthesizeInput {
  query: string;
  results: SearchResult[];
  attachment: ChatAttachment | null;
<<<<<<< Updated upstream
  geminiKeyOverride?: string;
=======
>>>>>>> Stashed changes
}

function buildCitations(results: SearchResult[]): ChatCitation[] {
  return results.slice(0, 8).map((item, idx) => ({
    index: idx + 1,
    id: item.id,
    title: item.title,
    source: item.source,
    path: item.path,
    url: item.url,
    score: item.score,
  }));
}

function buildNoMatchResponse(query: string, mode: "GEMINI" | "INDEX_FALLBACK", model: string | null, startedAt: number): ChatResponse {
  return {
    status: "NO_MATCH",
    mode,
    model,
    answer: `[NO_MATCH] Mansesi, saya tidak menemukan berkas atau sumber yang cocok untuk kueri "${query}". Coba gunakan kata kunci yang lebih umum, periksa ejaan nama berkas, atau perluas filter sumber ke ALL (aktifkan GITHUB_TOKEN / SEARCH_API_KEY di environment server jika ingin mencari di GitHub atau web).`,
    citations: [],
    latencyMs: Math.max(1, Date.now() - startedAt),
  };
}

function buildFallbackSummary(query: string, results: SearchResult[], attachment: ChatAttachment | null): string {
  const lines: string[] = [];
  if (results.length > 0) {
    lines.push(
      `Mansesi, saya menemukan ${results.length} sumber yang relevan untuk "${query}". Ringkasan berikut disusun langsung dari indeks lokal tanpa Gemini API key:`,
    );
    lines.push("");
    results.slice(0, 5).forEach((item, idx) => {
      const citationNum = idx + 1;
      const snippet = item.excerpt ? `${item.summary} (${item.excerpt})` : item.summary;
      lines.push(`[${citationNum}] ${item.title} (${item.source}, skor ${item.score}%): ${snippet}`);
    });
  } else {
    lines.push(`Mansesi, belum ada entri indeks yang cocok dengan "${query}", tetapi saya membaca berkas lampiran Anda:`);
  }

  if (attachment) {
    lines.push("");
    if (attachment.textContent) {
      const preview = attachment.textContent.slice(0, 600).replace(/\s+/g, " ").trim();
      lines.push(`Lampiran ${attachment.name}: "${preview}${attachment.textContent.length > 600 ? "..." : ""}"`);
    } else {
      lines.push(`Lampiran ${attachment.name} (${Math.max(1, Math.round(attachment.size / 1024))} KB) diterima sebagai metadata saja karena format biner tidak diekstrak langsung di browser.`);
    }
  }

  return lines.join("\n");
}

export async function synthesizeChatResponse({
  query,
  results,
  attachment,
<<<<<<< Updated upstream
  geminiKeyOverride,
}: SynthesizeInput): Promise<ChatResponse> {
  const startedAt = Date.now();
  const env = getServerEnv();
  const activeGeminiKey = (geminiKeyOverride ?? "").trim() || env.geminiApiKey;
  const hasGemini = Boolean(activeGeminiKey);
=======
}: SynthesizeInput): Promise<ChatResponse> {
  const startedAt = Date.now();
  const env = getServerEnv();
  const hasGemini = Boolean(env.geminiApiKey);
>>>>>>> Stashed changes
  const mode: "GEMINI" | "INDEX_FALLBACK" = hasGemini ? "GEMINI" : "INDEX_FALLBACK";

  if (results.length === 0 && !attachment?.textContent) {
    return buildNoMatchResponse(query, mode, hasGemini ? env.geminiModel : null, startedAt);
  }

  const citations = buildCitations(results);

  if (!hasGemini) {
    return {
      status: "OK",
      mode: "INDEX_FALLBACK",
      model: null,
      answer: buildFallbackSummary(query, results, attachment),
      citations,
      latencyMs: Math.max(1, Date.now() - startedAt),
    };
  }

  const contextBlocks = citations.map((citation) => {
    const match = results[citation.index - 1];
    return [
      `[${citation.index}] Judul: ${match.title}`,
      `Sumber: ${match.source} | Skor: ${match.score}% | Tanggal: ${match.date}`,
      `Path/URL: ${match.path}`,
      `Ringkasan: ${match.summary}`,
      match.excerpt ? `Kutipan: ${match.excerpt}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  });

  if (attachment?.textContent) {
    contextBlocks.push(
      `[LAMPIRAN] Nama: ${attachment.name}\nIsi (dipotong): ${attachment.textContent.slice(0, 4000)}`,
    );
  } else if (attachment) {
    contextBlocks.push(
      `[LAMPIRAN] Nama: ${attachment.name} (${attachment.size} bytes, metadata saja tanpa ekstraksi teks).`,
    );
  }

  const systemPrompt = [
    "Anda adalah AI Lycus, asisten pribadi untuk Mansesi.",
    "Panggil pengguna sebagai Mansesi di awal jawaban.",
    "Jawab dengan lugas, rapi, dan faktual hanya berdasarkan konteks yang diberikan.",
    "Jangan mengarang fakta, angka, URL, atau nama berkas.",
    "Jangan gunakan karakter em dash.",
    "Sertakan sitasi bernomor seperti [1], [2] yang sesuai dengan daftar konteks.",
    "Jika konteks tidak cukup menjawab pertanyaan, mulai jawaban dengan [NO_MATCH] dan jelaskan keterbatasannya secara jujur.",
  ].join(" ");

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(env.geminiModel)}:generateContent`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
<<<<<<< Updated upstream
        "x-goog-api-key": activeGeminiKey,
=======
        "x-goog-api-key": env.geminiApiKey,
>>>>>>> Stashed changes
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: systemPrompt }],
        },
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `Pertanyaan Mansesi: ${query}\n\nKonteks sumber:\n${contextBlocks.join("\n\n")}`,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 700,
        },
      }),
      signal: AbortSignal.timeout(12000),
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        status: "OK",
        mode: "INDEX_FALLBACK",
        model: env.geminiModel,
        answer: buildFallbackSummary(query, results, attachment),
        citations,
        warning: `Gemini API mengembalikan status ${response.status}; menampilkan ringkasan terstruktur dari indeks.`,
        latencyMs: Math.max(1, Date.now() - startedAt),
      };
    }

    const payload = (await response.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };
    const generatedText = payload.candidates?.[0]?.content?.parts
      ?.map((part) => part.text ?? "")
      .join("")
      .trim();

    if (!generatedText) {
      return {
        status: "OK",
        mode: "INDEX_FALLBACK",
        model: env.geminiModel,
        answer: buildFallbackSummary(query, results, attachment),
        citations,
        warning: "Respons Gemini kosong; menampilkan ringkasan terstruktur dari indeks.",
        latencyMs: Math.max(1, Date.now() - startedAt),
      };
    }

    const isNoMatch = generatedText.startsWith("[NO_MATCH]");
    return {
      status: isNoMatch ? "NO_MATCH" : "OK",
      mode: "GEMINI",
      model: env.geminiModel,
      answer: generatedText,
      citations: isNoMatch ? [] : citations,
      latencyMs: Math.max(1, Date.now() - startedAt),
    };
  } catch (error) {
    const reason =
      error instanceof Error && error.name === "TimeoutError"
        ? "Gemini API melebihi batas waktu"
        : "Gagal menghubungi Gemini API";
    return {
      status: "OK",
      mode: "INDEX_FALLBACK",
      model: env.geminiModel,
      answer: buildFallbackSummary(query, results, attachment),
      citations,
      warning: `${reason}; menampilkan ringkasan terstruktur dari indeks.`,
      latencyMs: Math.max(1, Date.now() - startedAt),
    };
  }
}
