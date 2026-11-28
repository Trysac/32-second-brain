import { describe, expect, it } from "vitest";
import { findCandidates } from "../src/candidates";
import type { ChatMessage, SheetRow } from "../src/types";

const msg = (n: number, text: string, kind: ChatMessage["kind"] = "text", day = 26): ChatMessage => ({
  id: `m${n}`,
  lineNo: n,
  ts: `2026-11-${String(day).padStart(2, "0")}T09:00:00`,
  author: "Celia",
  text,
  kind,
});
const row = (rowNo: number, o: Partial<SheetRow>): SheetRow => ({
  rowNo,
  sku: "",
  product: "",
  stock: 1,
  raw: {},
  ...o,
});

describe("findCandidates (R5)", () => {
  const rows = [
    row(2, { sku: "ACE-900", product: "Aceite Vegetal 900ml", client: "Bodega Sur" }),
    row(3, { sku: "ARR-1K", product: "Arroz Extra 1kg" }),
  ];

  it("matches by sku, case and punctuation insensitive", () => {
    const c = findCandidates([msg(1, "reponer ace-900 mañana")], rows);
    expect(c).toEqual([{ messageId: "m1", rowNo: 2, matchedOn: "sku" }]);
  });

  it("matches product with accents and plurals", () => {
    const c = findCandidates([msg(1, "Llegaron 20 cajas de ARROZ")], rows);
    expect(c).toEqual([{ messageId: "m1", rowNo: 3, matchedOn: "product" }]);
    const d = findCandidates([msg(2, "faltan aceites")], rows);
    expect(d[0]).toMatchObject({ rowNo: 2, matchedOn: "product" });
  });

  it("matches client name", () => {
    const c = findCandidates([msg(1, "llamó bodega sur, quiere hoy")], rows);
    expect(c).toEqual([{ messageId: "m1", rowNo: 2, matchedOn: "client" }]);
  });

  it("skips system, media and deleted messages", () => {
    const m = [msg(1, "ACE-900", "system"), msg(2, "ACE-900", "media"), msg(3, "ACE-900", "deleted")];
    expect(findCandidates(m, rows)).toEqual([]);
  });

  it("returns nothing for unrelated chat", () => {
    expect(findCandidates([msg(1, "buenos días a todos")], rows)).toEqual([]);
  });

  it("caps at max (default 40), newest messages first", () => {
    const m = Array.from({ length: 60 }, (_, i) => msg(i + 1, "ace-900", "text", 1 + (i % 28)));
    expect(findCandidates(m, rows)).toHaveLength(40);
    const c = findCandidates(m, rows, { max: 3 });
    expect(c).toHaveLength(3);
    const byId = new Map(m.map((x) => [x.id, x]));
    const ts = c.map((p) => byId.get(p.messageId)!.ts);
    expect(ts).toEqual([...ts].sort().reverse());
    expect(ts[0]).toBe([...m].map((x) => x.ts).sort().reverse()[0]);
  });
});
