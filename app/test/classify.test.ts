// @vitest-environment node
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { hashPrompt } from "@bolete/engine";
import { handleClassify } from "../functions/classify";
import { cassetteFetch } from "./fakeFetch";

const KEY = "test-key-not-real";
const prompt = readFileSync(new URL("../../prompts/contradiction-v1.md", import.meta.url), "utf8");
const pairs = [
  {
    messageId: "m11",
    rowNo: 2,
    matchedOn: "product",
    chat: { author: "Celia", ts: "2026-11-26T09:10:00", text: "Confirmé 40 cajas de aceite" },
    row: { sku: "ACE-900", stock: "12" },
  },
];

async function call(cassette: string, over: { key?: string | undefined; hash?: string } = {}) {
  const ff = cassetteFetch(cassette);
  const lines: string[] = [];
  const hash = over.hash ?? (await hashPrompt(prompt));
  const env = "key" in over ? { GEMINI_API_KEY: over.key } : { GEMINI_API_KEY: KEY };
  const res = await handleClassify(
    new Request("http://x/classify", {
      method: "POST",
      body: JSON.stringify({ promptId: "contradiction-v1", promptHash: hash, pairs }),
    }),
    { env, prompt, fetchImpl: ff.fetchImpl, record: (l) => void lines.push(l) },
  );
  return { res, ff, lines };
}

describe("classify function", () => {
  it("returns text and usage from a valid Gemini answer, one upstream call", async () => {
    const { res, ff } = await call("gemini-valid");
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.text).toBe('{"contradictions":[]}');
    expect(body.usage).toMatchObject({ tokensIn: 120, tokensOut: 30 });
    expect(typeof body.usage.model).toBe("string");
    expect(ff.calls).toHaveLength(1);
  });

  it("sends the key in a header, never in the URL, and never echoes it", async () => {
    const { res, ff, lines } = await call("gemini-valid");
    expect(ff.calls[0]!.url).not.toContain(KEY);
    expect(JSON.stringify(ff.calls[0]!.headers)).toContain(KEY);
    expect(await res.clone().text()).not.toContain(KEY);
    expect(lines.join("")).not.toContain(KEY);
  });

  it("appends one run record without chat text", async () => {
    const { lines } = await call("gemini-valid");
    expect(lines).toHaveLength(1);
    expect(lines[0]).not.toContain("Confirmé");
    expect(JSON.parse(lines[0]!)).toMatchObject({ source: "live", promptId: "contradiction-v1", tokensIn: 120 });
  });

  it("passes an upstream 402 through", async () => {
    const { res, lines } = await call("gemini-402");
    expect(res.status).toBe(402);
    expect(JSON.parse(lines[0]!).fallbackReason).toBe("http_402");
  });

  it("maps a malformed upstream answer to 502", async () => {
    expect((await call("gemini-malformed")).res.status).toBe(502);
  });

  it("maps an upstream timeout to 504", async () => {
    expect((await call("gemini-timeout")).res.status).toBe(504);
  });

  it("fails with 500 and no upstream call when the key is missing", async () => {
    const { res, ff } = await call("gemini-valid", { key: undefined });
    expect(res.status).toBe(500);
    expect(ff.calls).toHaveLength(0);
  });

  it("rejects a prompt hash that does not match the deployed prompt", async () => {
    const { res, ff } = await call("gemini-valid", { hash: "0".repeat(64) });
    expect(res.status).toBe(409);
    expect(ff.calls).toHaveLength(0);
  });

  it("rejects a malformed body with 400", async () => {
    const ff = cassetteFetch("gemini-valid");
    const res = await handleClassify(new Request("http://x/classify", { method: "POST", body: "no json" }), {
      env: { GEMINI_API_KEY: KEY },
      prompt,
      fetchImpl: ff.fetchImpl,
      record: () => {},
    });
    expect(res.status).toBe(400);
  });
});
