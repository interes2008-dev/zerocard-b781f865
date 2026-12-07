export interface Article {
  title: string;
  description: string;
  content: string;
}

export const articleResponseFormat = {
  type: "json_schema" as const,
  json_schema: {
    name: "blog_article",
    strict: true,
    schema: {
      type: "object",
      properties: {
        title: { type: "string" },
        description: { type: "string" },
        content: { type: "string" },
      },
      required: ["title", "description", "content"],
      additionalProperties: false,
    },
  },
};

// Repair literal control characters inside JSON strings only. Never invent
// missing text or closing delimiters, which could publish a truncated article.
function escapeControls(raw: string): string {
  let quoted = false;
  let escaped = false;
  let result = "";
  for (const char of raw) {
    if (escaped) {
      result += char;
      escaped = false;
      continue;
    }
    if (quoted && char === "\\") escaped = true;
    if (char === '"') quoted = !quoted;
    result += quoted && char.charCodeAt(0) < 32
      ? `\\u${char.charCodeAt(0).toString(16).padStart(4, "0")}`
      : char;
  }
  return result;
}

export function parseArticleResponse(raw: string, finishReason: string | null): Article {
  if (finishReason !== "stop") {
    throw new Error(finishReason === "length"
      ? "AI article was truncated; nothing was saved"
      : "AI did not complete the article; nothing was saved");
  }
  const clean = raw.replace(/^\s*```(?:json)?\s*/i, "").replace(/\s*```\s*$/i, "").trim();
  let parsed: unknown;
  try {
    parsed = JSON.parse(clean);
  } catch {
    const start = clean.indexOf("{");
    const end = clean.lastIndexOf("}");
    if (start < 0 || end < start) throw new Error("AI returned invalid JSON");
    try {
      parsed = JSON.parse(escapeControls(clean.slice(start, end + 1)));
    } catch {
      throw new Error("AI returned invalid JSON");
    }
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("AI returned an invalid article");
  }
  if (!("title" in parsed) || typeof parsed.title !== "string" || !parsed.title.trim()
    || !("description" in parsed) || typeof parsed.description !== "string" || !parsed.description.trim()
    || !("content" in parsed) || typeof parsed.content !== "string" || !parsed.content.trim()) {
    throw new Error("AI article requires non-empty title, description and content");
  }
  return { title: parsed.title, description: parsed.description, content: parsed.content };
}