// Regenerates seed/andina-ledger.json from the seed chat + sheet with the valid cassette.
import { readFileSync, writeFileSync } from "node:fs";
import { detectContradictions, findCandidates, parseChatExport, parseSheetCsv } from "../engine/src/index";
import { cassetteLlm } from "../engine/test/cassette";

const rd = (n: string) => readFileSync(new URL(`../seed/${n}`, import.meta.url), "utf8");
const msgs = parseChatExport(rd("andina-chat.txt"));
const rows = parseSheetCsv(rd("andina-stock.csv"));
const r = await detectContradictions(findCandidates(msgs, rows), msgs, rows, cassetteLlm("valid"), { items: [] }, {
  promptId: "contradiction-v1",
  promptHash: "seed",
});
writeFileSync(new URL("../seed/andina-ledger.json", import.meta.url), JSON.stringify(r.items, null, 2) + "\n");
console.log(r.source, r.items.length);
