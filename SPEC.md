# SPEC: bolete-contradiction-ledger

## Goal / Why
- Rosa uploads a WhatsApp chat export (.txt) plus a stock CSV. Bolete returns at most 3 contradictions on day one, each citing the chat line and the sheet row, plus a navigable prototype for onboarding and use cases 1–3 (`docs/scope.md` rev 5).
- The chat-versus-sheet cross-check is the one part Mycelium has no counterpart for (`docs/research/05-code-and-tooling-check.md`, 4b). It must run for real, and the demo must never depend on it working.

## Out of Scope
- Live WhatsApp, Gmail, Sheets or ERP connections; authentication; mobile apps; other Mycelium areas.
- Live Sheets sync (a shared link is read per upload or on "Volver a leer"); share target on iOS (Safari has none); PDF report; more than 8 media files per review.
- Sends without the user: Bolete never sends; v2 opens a prefilled `wa.me` link the user sends from WhatsApp.

## Architecture (ADR-002, supersedes ADR-001)
- `engine/`: a pure TypeScript core (no React, no network, no DOM), tested with Vitest in this repo. Hexagonal: domain + `LlmPort`.
- `app/`: Vite + React + TypeScript UI in this repo, importing `engine/` directly (npm workspace). Container/presentational split; screens in `app/src/screens/`, atoms in `app/src/ui/`.
- `app/functions/classify.ts`: one serverless function (Cloudflare Pages Functions shape) that implements `LlmPort` against Gemini Flash with `GEMINI_API_KEY` from env, and appends `RunRecord` to `runs/runs.jsonl` locally (stdout in production). Local dev serves it through a Vite dev proxy.
- `seed/`: fictional Distribuidora Andina data, shared by tests, the fallback and the mock screens.

## Interface Contracts
- `parseChatExport(text: string)` → `ChatMessage[]` {`id`, `lineNo`, `ts` (ISO, local), `author`, `text`, `kind`: `text|media|system|deleted`} / throws `ChatFormatError` when no line matches a known format.
- `parseSheetCsv(text: string)` → `SheetRow[]` {`rowNo` (1-based, header = 1), `sku`, `product`, `stock`, `client?`, `ordered?`, `promisedDate?`, `raw`} / throws `SheetFormatError` {`missing`: string[]} when `sku`/`product` and `stock` are not found.
- `findCandidates(msgs, rows, opts)` → `CandidatePair[]` {`messageId`, `rowNo`, `matchedOn`: `sku|product|client`}, capped at `opts.max` (default 40), newest messages first.
- `LlmPort.classify(req: ClassifyRequest)` → `Promise<ClassifyResponse>`; request = {`promptId`, `promptHash`, `pairs`}; response = raw JSON text + `usage` {`model`, `tokensIn`, `tokensOut`, `latencyMs`, `costUsd?`}.
- `detectContradictions(pairs, msgs, rows, llm, fallback)` → `Promise<LedgerResult>` {`source`: `live|sample`, `items`: `Contradiction[]` (≤3 shown, rest kept), `run`: `RunRecord`}.
- `Contradiction` {`id`, `kind`: `stock_short|date_conflict|qty_mismatch|other`, `summaryEs`, `chat` {`messageId`, `lineNo`, `quote`, `author`, `ts`}, `sheet` {`rowNo`, `columns`: Record<string,string>}, `confidence`: `verificado|supuesto|no_pude_revisar`, `missing`: string[], `tier`: `gris|azul|rojo`, `draftEs?`}.
- `RunRecord` {`runId`, `startedAt`, `promptId`, `promptHash`, `model`, `temperature` (0), `tokensIn`, `tokensOut`, `costUsd|null`, `latencyMs`, `source`, `fallbackReason?`}.
- Prompt file: `prompts/contradiction-v1.md`; id `contradiction-v1`, hash = SHA-256 of the file bytes.

## Requirements
- R1 GIVEN an Android or iOS export in a Spanish locale WHEN parsed THEN the system SHALL return one message per entry, join continuation lines into the previous message, tag media placeholders, system lines and deleted messages by `kind`, and keep the source `lineNo` of the first line.
- R2 GIVEN text with no recognisable line WHEN parsed THEN the system MUST throw `ChatFormatError` and the UI SHALL say which formats are accepted.
- R3 GIVEN a CSV with Spanish or English headers (`sku|código`, `producto|product`, `stock|existencias`, `cliente`, `pedido|cantidad`, `fecha_entrega`), comma or semicolon separated, WHEN parsed THEN the system SHALL map them case- and accent-insensitively and keep `rowNo` as the spreadsheet row.
- R4 GIVEN a CSV missing the required columns WHEN parsed THEN the system MUST throw `SheetFormatError` listing them.
- R5 GIVEN messages and rows WHEN candidates are built THEN the system SHALL pair only messages that name a row's SKU, product (normalised token match) or client, skip `system`/`media`/`deleted`, and never exceed `max`.
- R6 GIVEN candidates WHEN detection runs THEN the system SHALL make exactly one `LlmPort.classify` call, at temperature 0, with the versioned prompt id and hash.
- R7 GIVEN an LLM response WHEN it fails schema validation, cites a `messageId`/`rowNo` not in the candidates, times out (30 s; raised from 20 s after the first live Gemini run, commit b82d99c in the app repo) or errors (incl. HTTP 402) THEN the system SHALL return the seeded ledger with `source: sample` and `fallbackReason`, and never invent a citation.
- R8 GIVEN a valid response WHEN the ledger is built THEN every item SHALL carry both citations taken from the parsed data (not from LLM text), and any unknown fact SHALL appear in `missing` and render as `[FALTA: …]`.
- R9 GIVEN zero candidates WHEN detection runs THEN the system SHALL make no LLM call and return an empty live result with the message "No encontré contradicciones entre este chat y esta planilla".
- R10 GIVEN any run THEN the system SHALL produce one `RunRecord`; the serverless function SHALL append it to `runs/runs.jsonl` (append-only; stdout in production) and never log chat text or keys.
- R11 GIVEN a ledger item WHEN it is shown THEN the UI SHALL show its tier (gris/azul/rojo), the exact draft or change before approval, and for `azul` an "Deshacer" that restores the previous state in one tap.
- R12 GIVEN `source: sample` WHEN shown THEN the UI SHALL label it "Datos de ejemplo" visibly.

## Task plan (atomic, test first)
- [x] T0 Scaffold npm workspace: `engine/` (TS strict, Vitest, zod), `app/`, `seed/`, `prompts/`, `justfile` with `verify` (typecheck + tests + build) — verify: `npm test -w engine`
- [x] T1 (R1, R2) `parseChatExport` with fixtures for Android and iOS es-locale exports (multi-line, media, system, deleted; strip U+200E/U+200F/U+202F; `a. m.`/`p. m.`; day-first; skip the encryption line). Media and system strings are regex lists, not fixed text; the Android fixture follows the real sample in research 06 (`d/M/yyyy, HH:mm - Autor: texto`, `<Multimedia omitido>`, `<Se editó este mensaje.>`, author-less system lines); iOS and 12h fixtures stay provisional. Fixtures are fictional; never commit a real export — verify: `npm test -- chat`
- [x] T2 (R3, R4) `parseSheetCsv` with header aliases, `;`/`,`, quoted fields — verify: `npm test -- sheet`
- [x] T3 (R5) `findCandidates` with normalisation (lowercase, accents, plurals `caja/cajas`) — verify: `npm test -- candidates`
- [x] T4 (R6, R7, R8, R9) `detectContradictions` with a fake `LlmPort` and recorded cassettes in `engine/test/cassettes/` (valid, invalid JSON, wrong citation, timeout, 402) — verify: `npm test -- detect`
- [x] T5 (R10) `RunRecord` builder + prompt hash — verify: `npm test -- run`
- [x] T6 Seed: `seed/andina-chat.txt`, `seed/andina-stock.csv`, `seed/andina-ledger.json` (the 3 day-one contradictions from scope §3.A.4); a test proves the seeded ledger is what the engine yields from the seed with the valid cassette — verify: `npm test -- seed`
- [x] T7 `prompts/contradiction-v1.md`: Spanish output, JSON schema, the citation rule, `[FALTA]` rule — verify: `npm test -- prompt` (file exists, hash stable, schema example parses)
- [x] T8 `engine/README` + root README flows/architecture section — verify: `npm test`
- [x] T9 (optional) `.xlsx` read in the browser (own zip + sheet XML reader, no SheetJS) behind the same `SheetRow` contract; app commit ea044c6
- UI in `app/` (component tests with Testing Library for R11, R12 and the upload errors; every screen checked by screenshot against `docs/scope.md` §3 and §6):
  - L1 onboarding: Myko's 3 questions, the upload (chat + CSV, plus a "Usar datos de ejemplo" button), the "never asks for" list, the source map.
  - L2 day-one X-ray (R12) + `app/functions/classify.ts` (R6, R10), tested with cassettes.
  - L3 use case 1: ledger, footer Verificado/Supuesto/No pude revisar, tiers, draft, approve, undo (R11).
  - L4 use case 2: client rules with speaker quote, date, re-confirm.
  - L5 use case 3: operations Home of exceptions inside Celia's Home.
  - L6 Mycelium brand theme: tokens and fonts from research 06 (Inter Tight / Inter / JetBrains Mono fallbacks), teal only at the contradiction moment, copy with no exclamation marks or em dashes.

## v2 (2026-11-28; app repo, each test first)
- R13 GIVEN pasted tab- or comma-separated text WHEN read THEN it SHALL go through `parseSheetCsv`; GIVEN a `docs.google.com/spreadsheets` link THEN a server fn SHALL fetch only that host's `/export?format=csv` (10 s, 5 MB) and say in Spanish when the sheet is not shared by link.
- R14 GIVEN a text message with a promise ("te aviso", "les cuento", "reviso", "confirmo", "lo veo") WHEN its author sends no later text message THEN `findOpenPromises` SHALL list it with its chat line, `supuesto`, and a nudge draft, outside the 3-item limit.
- R15 GIVEN a `precio` column WHEN an item is shown THEN the UI SHALL show money at risk in S/ (stock_short: (pedido − stock) × precio; qty_mismatch: |chat − planilla| × precio; date_conflict: pedido × precio) and a total; with no price it SHALL show nothing.
- R16 GIVEN an approved draft WHEN shown THEN the UI SHALL offer "Abrir en WhatsApp" (`https://wa.me/?text=`, or `wa.me/<digits>` when the row has a phone).
- R17 GIVEN a .zip with voice notes (.opus) or photos (.jpg/.png) named in chat lines WHEN the user opts in ("se envían a Gemini") THEN a server fn SHALL transcribe or read each (≤8 files, ≤4 MB each) with prompt `media-v1`, replace that message text, mark it `via: audio|image`, and cite it as "Audio/Foto de X (transcrito)"; failures leave the message as media.
- R18 GIVEN a previous run's ledger WHEN a new run ends THEN the UI SHALL show new, still open and resolved items, keyed by kind + sku + client.
- R19 GIVEN a question WHEN asked THEN the app SHALL send only locally retrieved lines and rows (≤30 messages, ≤20 rows) with prompt `ask-v1`, keep only citations that were sent, and with none answer "No lo encuentro en tus archivos."
- Every new prompt is a versioned file (id + SHA-256) and every call logs model, tokens and latency.
- [x] T10 (R13) paste + Sheets link · [x] T11 (R14) open promises · [x] T12 (R15) money at risk · [x] T13 (R16) WhatsApp link
- [x] T14 (R17) media from zip + seed demo zip (fictional TTS audio, drawn order photo) · [x] T15 (R18) compare + day-2 seed sheet · [x] T16 (R19) Ask Bolete

## v3 (2026-11-28; app repo, each test first; every High and Medium item of the v3 backlog)
- R20 GIVEN a review of an uploaded sheet WHEN "Descargar planilla corregida" THEN the app SHALL return the same CSV (same delimiter and rows) plus a `revisar_bolete` column with "chat línea N dice X (antes Y)"; a qty_mismatch with a numeric chat value SHALL also set `pedido` to it. Nothing else changes.
- R21 GIVEN shown items with a `fecha_entrega` WHEN "Agregar recordatorios" THEN the app SHALL return an RFC 5545 `.ics` with one all-day event per dated item, citing the chat line; undated items are skipped.
- R22 GIVEN an item WHEN Rosa marks "No es una contradicción" THEN it SHALL leave the list and the total (kept by kind + sku + client, persisted), the next held item SHALL take its place, and an undo SHALL restore it.
- R23 GIVEN transcribed media WHEN "Cómo lo revisé" opens THEN it SHALL list each chat line, `audio|foto` and the first 200 characters read.
- R24 GIVEN a live review WHEN shown THEN the page SHALL state time, tokens and an estimated cost in USD from per-model prices in code (source and date in a comment), adding media and question calls.
- R25 GIVEN a sheet read from a Google Sheets link WHEN "Volver a leer la planilla" THEN the app SHALL fetch it again, rerun detection with the stored chat, and show the comparison (R18) without a new upload.
- R26 GIVEN aliases ("Sur" = "Bodega Sur") WHEN candidates are found THEN a message SHALL match a row when its text or its author names the row's client or an alias; aliases are persisted and editable.
- R27 GIVEN a `precio` or `direccion` column WHEN chat and sheet disagree THEN detection SHALL also report `price_mismatch` and `address_mismatch` with prompt `contradiction-v2`; money at risk for price = |chat − planilla| × pedido; `contradiction-v1` and its cassettes stay unchanged.
- R28 GIVEN several chat exports WHEN uploaded together THEN one review SHALL read them all (≤40 pairs in total), and each citation SHALL name its chat ("Chat <archivo> · línea N"); the first chat keeps ids `m<line>`, the others `c<k>-m<line>`.
- [x] T17 (R20) corrected sheet · [x] T18 (R21) .ics · [x] T19 (R22) dismiss + undo · [x] T20 (R23) transcripts listed
- [x] T21 (R24) cost and time · [x] T22 (R25) re-read Sheets link · [x] T23 (R26) client aliases
- [x] T24 (R27) price and address kinds · [x] T25 (R28) several chats per review

## v4 (2026-11-28; app repo, each test first; every High and Medium item, plus the design pass of ADR-003)
- Held items: already shown by "Guardé N contradicciones más" (app `radiografia.tsx`); no new work.
- R29 GIVEN rows that share a SKU WHEN the summed `pedido` exceeds that SKU's `stock` THEN `findOversold` SHALL list sku, demand, stock, shortfall and every row cited, plus S/ at risk (shortfall × precio) when priced; deterministic, no LLM call, outside the 3-item limit.
- R30 GIVEN a row whose `fecha_entrega` is before today (clock injected) WHEN no later text message naming its client or SKU says "entregado|llegó|recibido|ya está" THEN `findOverdue` SHALL list it citing the row and its last chat mention, as `supuesto`.
- R31 GIVEN a review WHEN "Resumen del día por WhatsApp" THEN the app SHALL build a plain text (≤1,000 chars) with up to 3 items and their citations, open promises, overdue and oversold counts and S/ at risk, show it before sending, and open `wa.me/?text=`; Bolete never sends.
- R32 GIVEN `evals/cases/*.json` (fictional chat + sheet + expected `kind`+`messageId`+`rowNo`) WHEN the eval test runs THEN `scoreEval` SHALL report precision and recall per case and per prompt version from recorded cassettes, and fail below the committed baseline; a held-out split is never used to tune; live re-recording only through an explicit script with a USD cap.
- R33 GIVEN a review WHEN `/clientes` opens THEN each sheet client SHALL show its rows, items, promises, overdue rows and S/ at risk, sorted by S/ at risk; a client links to the items filtered to it.
- R34 GIVEN finished reviews WHEN `/historial` opens THEN the app SHALL list each persisted review (≤30: date, items, S/ at risk, source) newest first with a trend line of S/ at risk.
- R35 GIVEN a stock_short or oversold item WHEN shown THEN it SHALL suggest "Reponer N de <producto>" with N = shortfall, citing the row, as a gris draft that changes nothing.
- R36 GIVEN an .xlsx with several worksheets WHEN read THEN the app SHALL list them, preselect the first one with the required columns, and reparse on change.
- R37 GIVEN stored data WHEN "Borrar mis datos" is confirmed THEN the app SHALL remove every Bolete localStorage key and in-memory state and return to onboarding; there is nothing on a server to delete.
- R38 GIVEN any screen at 360 px wide THEN nothing SHALL scroll sideways; every action SHALL be reachable by keyboard with a visible focus ring, an accessible name and a skip link.
- R39 GIVEN a production build outside an iframe THEN a web manifest, icons and a service worker SHALL make the app installable and play "Usar datos de ejemplo" offline; the Lovable preview never registers it. R40 GIVEN the installed app on Android WHEN a chat .txt or .zip is shared to Bolete THEN the manifest `share_target` SHALL open onboarding with that file loaded; real-phone check is Miguel's.
- R41 GIVEN any screen THEN it SHALL follow ADR-003 (one primary action per screen, money and citations first, plain Spanish for an ops lead, brand tokens); every string change is listed in the build log.
- [ ] T26 (R29) oversold · [ ] T27 (R30) overdue · [ ] T28 (R31) daily digest · [ ] T29 (R32) eval set + baseline · [ ] T30 (R33) clients · [ ] T31 (R34) history · [ ] T32 (R35) restock · [ ] T33 (R36) worksheet pick · [ ] T34 (R37) delete data · [ ] T35 (R38) responsive + keyboard · [ ] T36 (R39) PWA · [ ] T37 (R40) share target · [ ] T38 (R41) design pass

## v5 to v7 (2026-11-28; app repo, test first)
- R42 GIVEN onboarding step 1 or the sidebar WHEN "Ver demo de 1 minuto" THEN the app SHALL load the sample data and walk 6 steps (Radiografía, citations, Pedidos, Inicio, Reglas, Fuentes) in a panel with "Paso n de 6", Anterior, Siguiente and Salir (Esc), navigating per step; ≤170 words in all, no exclamation marks or em dashes; the last step opens onboarding to upload real files; no LLM call; the tour is not persisted.
- R43 GIVEN a review (sample or live) WHEN "Exportar a Mycelium" THEN the app SHALL download `bolete-mycelium-<fecha>.zip`, a store-only zip built in the browser (no new dependency, no LLM call) holding an ai-brain-starter vault: `Meta/Facts/` one `type: fact` per client rule (provenance whatsapp, `last_verified` = said on, `freshness_days` 60), `Meta/Exceptions/` one `type: exception` per contradiction (chat line and sheet row as provenance, confidence), `Meta/Decisions/` one `type: decision` per approved or discarded item, `CRM/` one card per client, and `README.md`; every note has YAML frontmatter and keeps its citation.
- R44 GIVEN `GEMINI_API_KEY` in Lovable Secrets WHEN the seed chat and sheet are uploaded on the preview THEN the ledger SHALL be `source: live` with run info, not sample; checked 2026-11-28 (gemini-3.8-flash, 5.7 s, 15 messages, 16 rows, 13 pairs, 3 items); the published URL picks the key up only after Publicar (Miguel).
- R45 GIVEN a real stock sheet WHEN read THEN stock and quantities SHALL accept thousands separators (`1.200`, `1,200` = 1200; `1,5` = 1.5) and a trailing unit (`40 cajas` = 40); headers SHALL also match common names by prefix (Cod., Descripción, Stock actual, Saldo, Existencias, Disponible, Cant., Cantidad pedida, F. entrega, Fecha de entrega) without taking stock mínimo or Nº pedido; a chat line whose "author" holds quotes is a system message.
- R46 GIVEN sample data and no live review WHEN /historial opens THEN it SHALL show 4 fictional past reviews with a falling S/ trend, labelled "Datos de ejemplo"; they are never saved and a live review replaces them.
- [x] T39 (R42) guided demo tour · [x] T40 (R43) Mycelium vault export · [x] T41 (R44) live analysis on the preview · [ ] T42 (R45) real sheet formats · [ ] T43 (R46) sample history

## Open questions (≤5, closed)
- Runtime LLM: Gemini Flash via `GEMINI_API_KEY` from env (free tier). Hosting (Cloudflare Pages or other) and whether to also mirror the UI in Lovable: Miguel decides at the end.

## Invariants
- Tests never call a live LLM; only cassettes. Live calls only from the running app.
- Citations always come from parsed data; the LLM only classifies and words the summary.
- At most one LLM call per run; the raw files never leave the browser, only the candidate pairs.
- The demo works with no network: "Usar datos de ejemplo" plays the seeded ledger.
- No keys, local paths, usernames or emails in the repo; `runs` and cassettes are append-only.
- Every screen states its source, that actions wait for approval, and that the memory belongs to the company.
