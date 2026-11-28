# @bolete/engine

Pure TypeScript, no I/O. Hexagonal: the model sits behind `LlmPort`.

| Module | Role |
|---|---|
| `chat.ts` | Parse WhatsApp .txt into messages with line numbers; `ChatFormatError` on unreadable input |
| `sheet.ts` | Parse stock CSV into rows with row numbers; `SheetFormatError` |
| `candidates.ts` | Pair chat messages with sheet rows by product/client mention |
| `schema.ts` | zod schema for the model reply |
| `run.ts` | `RunRecord` shape and prompt hash |
| `detect.ts` | `detectContradictions(pairs, msgs, rows, llm, {items}, opts)`: one classify call, timeout (default 20000 ms), validates citations, caps at 3 (`MAX_SHOWN`), falls back with a `fallbackReason` (`invalid_json`, `schema`, `wrong_citation`, `timeout`, `http_<status>`, `error`) |

Zero candidate pairs returns the live empty result (`EMPTY_MESSAGE_ES`) without calling the model.

Tests: `npm run test -w engine`. Cassettes live in `engine/test/cassettes/`.
