import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { detectContradictions } from "../src/detect";
import { findCandidates } from "../src/candidates";
import { parseChatExport } from "../src/chat";
import { parseSheetCsv } from "../src/sheet";
import type { Contradiction } from "../src/types";
import { cassetteLlm } from "./cassette";

const seed = (n: string) => readFileSync(new URL(`../../seed/${n}`, import.meta.url), "utf8");
const msgs = parseChatExport(seed("andina-chat.txt"));
const rows = parseSheetCsv(seed("andina-stock.csv"));
const pairs = findCandidates(msgs, rows);
const sample: Contradiction[] = [
  {
    id: "sample-1",
    kind: "other",
    summaryEs: "ejemplo",
    chat: { messageId: "m1", lineNo: 1, quote: "q", author: "a", ts: "2026-11-26T09:00:00" },
    sheet: { rowNo: 2, columns: {} },
    confidence: "supuesto",
    missing: [],
    tier: "gris",
  },
];
const ctx = { promptId: "contradiction-v1", promptHash: "abc", timeoutMs: 50 };
const run = (name: string, p = pairs) => {
  const llm = cassetteLlm(name);
  return detectContradictions(p, msgs, rows, llm, { items: sample }, ctx).then((r) => ({ r, llm }));
};

describe("detectContradictions (R6-R9)", () => {
  it("valid cassette: one call at the versioned prompt, live items, citations from parsed data", async () => {
    const { r, llm } = await run("valid");
    expect(llm.calls).toHaveLength(1);
    expect(llm.calls[0]).toMatchObject({ promptId: "contradiction-v1", promptHash: "abc" });
    expect(llm.calls[0]!.pairs.length).toBe(pairs.length);
    expect(r.source).toBe("live");
    expect(r.items).toHaveLength(3);
    expect(r.shown).toBe(3);
    const first = r.items[0]!;
    const m11 = msgs.find((m) => m.id === "m11")!;
    expect(first.chat).toEqual({
      messageId: "m11",
      lineNo: m11.lineNo,
      quote: m11.text,
      author: m11.author,
      ts: m11.ts,
    });
    expect(first.sheet.rowNo).toBe(2);
    expect(first.sheet.columns["stock"]).toBe("12");
    expect(first.missing).toEqual(["cantidad que llega el jueves"]);
    expect(r.run).toMatchObject({ source: "live", temperature: 0, model: "gemini-2.5-flash", promptHash: "abc" });
    expect(r.run.fallbackReason).toBeUndefined();
  });

  it.each([
    ["invalid-json", "invalid_json"],
    ["schema-mismatch", "schema"],
    ["wrong-citation", "wrong_citation"],
    ["http-402", "http_402"],
    ["timeout", "timeout"],
  ])("%s falls back to the sample ledger (%s)", async (name, reason) => {
    const { r } = await run(name);
    expect(r.source).toBe("sample");
    expect(r.fallbackReason).toBe(reason);
    expect(r.items).toEqual(sample);
    expect(r.run).toMatchObject({ source: "sample", fallbackReason: reason });
  });

  it("zero candidates: no LLM call, empty live result with message", async () => {
    const { r, llm } = await run("valid", []);
    expect(llm.calls).toHaveLength(0);
    expect(r.source).toBe("live");
    expect(r.items).toEqual([]);
    expect(r.emptyMessageEs).toBe("No encontré contradicciones entre este chat y esta planilla");
  });

  it("keeps more than 3 items but shows 3", async () => {
    const llm = cassetteLlm("valid");
    const orig = llm.classify.bind(llm);
    llm.classify = async (req) => {
      const res = await orig(req);
      const j = JSON.parse(res.text);
      j.contradictions.push({ ...j.contradictions[0], messageId: "m10", rowNo: 2 });
      return { ...res, text: JSON.stringify(j) };
    };
    const r = await detectContradictions(pairs, msgs, rows, llm, { items: sample }, ctx);
    expect(r.items).toHaveLength(4);
    expect(r.shown).toBe(3);
  });

  it("empty valid answer is a live empty result", async () => {
    const { r } = await run("empty");
    expect(r.source).toBe("live");
    expect(r.items).toEqual([]);
    expect(r.emptyMessageEs).toMatch(/No encontré contradicciones/);
  });
});
