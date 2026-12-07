import { describe, expect, test } from "bun:test";
import { parseArticleResponse } from "./article-response.ts";

const article = { title: "USDT card", description: "Card fees explained", content: '## Fees\n\nCheck "USD" fees.\n\n- First\n- Second' };

describe("article response regression", () => {
  test("preserves markdown and escaped quotes from structured JSON", () => {
    expect(parseArticleResponse(JSON.stringify(article), "stop")).toEqual(article);
  });
  test("reproduces the original JSON.parse failure and repairs literal newlines", () => {
    const raw = '{"title":"Card","description":"Fees","content":"## Fees\n\n- USD\n- EUR"}';
    expect(() => JSON.parse(raw)).toThrow();
    expect(parseArticleResponse(raw, "stop").content).toBe("## Fees\n\n- USD\n- EUR");
  });
  test("accepts a fenced or wrapped complete JSON object", () => {
    expect(parseArticleResponse(`\`\`\`json\n${JSON.stringify(article)}\n\`\`\``, "stop")).toEqual(article);
    expect(parseArticleResponse(`Here is the article:\n${JSON.stringify(article)}`, "stop")).toEqual(article);
  });
  test("rejects truncated responses even when the JSON happens to be valid", () => {
    expect(() => parseArticleResponse(JSON.stringify(article), "length")).toThrow("truncated");
  });
  test("does not repair missing article text or delimiters", () => {
    expect(() => parseArticleResponse('{"title":"Card","content":"unfinished', "stop")).toThrow();
  });
  test("rejects missing, empty and incorrectly typed required fields", () => {
    for (const value of [{ ...article, content: null }, { ...article, title: " " }, { title: "Card" }]) {
      expect(() => parseArticleResponse(JSON.stringify(value), "stop")).toThrow();
    }
  });
  test("rejects refusals and streams without a completion signal", () => {
    for (const reason of ["content_filter", "error", null]) {
      expect(() => parseArticleResponse(JSON.stringify(article), reason)).toThrow("nothing was saved");
    }
  });
});