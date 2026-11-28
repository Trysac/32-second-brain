import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { detectContradictions } from "../src/detect";
import { findCandidates } from "../src/candidates";
import { parseChatExport } from "../src/chat";
import { parseSheetCsv } from "../src/sheet";
import { cassetteLlm } from "./cassette";

const seed = (n: string) => readFileSync(new URL(`../../seed/${n}`, import.meta.url), "utf8");

describe("seed ledger", () => {
  it("equals the engine output from the seed with the valid cassette", async () => {
    const msgs = parseChatExport(seed("andina-chat.txt"));
    const rows = parseSheetCsv(seed("andina-stock.csv"));
    const pairs = findCandidates(msgs, rows);
    const r = await detectContradictions(pairs, msgs, rows, cassetteLlm("valid"), { items: [] }, {
      promptId: "contradiction-v1",
      promptHash: "seed",
    });
    expect(r.source).toBe("live");
    const ledger = JSON.parse(seed("andina-ledger.json"));
    expect(ledger).toEqual(JSON.parse(JSON.stringify(r.items)));
    expect(ledger).toHaveLength(3);
  });

  it("cites only real chat lines and sheet rows", () => {
    const msgs = parseChatExport(seed("andina-chat.txt"));
    const rows = parseSheetCsv(seed("andina-stock.csv"));
    for (const c of JSON.parse(seed("andina-ledger.json"))) {
      expect(msgs.find((m) => m.id === c.chat.messageId)?.lineNo).toBe(c.chat.lineNo);
      expect(rows.find((x) => x.rowNo === c.sheet.rowNo)).toBeTruthy();
    }
  });
});
