import type {} from "../_shared/ai-gateway/models.d.ts";
import { streamChatCompletion } from "npm:@lovable.dev/ai-gateway@0.1.22";
import { articleResponseFormat, parseArticleResponse } from "./article-response.ts";

export async function generateArticle(systemPrompt: string, userPrompt: string) {
  const stream = await streamChatCompletion({
    // The gateway already redirects the retired Gemini 2.5 model to this model.
    model: "google/gemini-3.8-flash",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    response_format: articleResponseFormat,
  });
  let raw = "";
  let finishReason: string | null = null;
  for await (const event of stream) {
    if (!("choices" in event)) continue;
    for (const choice of event.choices) {
      if (choice.index !== 0) continue;
      raw += choice.delta.content ?? "";
      if (choice.finish_reason) finishReason = choice.finish_reason;
    }
  }
  return parseArticleResponse(raw, finishReason);
}