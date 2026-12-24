export function getSafeExternalUrl(raw: string | null | undefined): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function sanitizeCsvOrText(value: string, maxLength = 4000): string {
  return value.replace(/\u0000/g, "").slice(0, maxLength).trim();
}
