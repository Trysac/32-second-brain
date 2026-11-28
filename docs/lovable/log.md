# Lovable build log: Bolete final UI

- Project: "Bolete Operations Agent" in Miguel's Lovable account, not published.
- Date: 2026-11-28.
- Prompts sent: P1 to P5 from `prompts.md`, one each, about 5 credits. Balance read later in the project menu: 15.6 used, 89.4 left.

## Differences from `prompts.md`
- P2 also asked for agent chips (Bolete open, others locked) and a "Leí 1 chat y 1 planilla" summary step.
- P3 also fixed the chips to "Bolete" plus a locked "Otros agentes de Mycelium" (Lovable had invented agent names), added conflict values per item, a "Revisar pedidos en riesgo" button and the rojo dialog text "Esta acción cambia dinero o rutas. También debe aprobar: Finanzas (nota de crédito)."
- P4 also gave full rule quotes (fictional speakers), the "Home de Celia > Operaciones" header, 2 decisions, /inicio as landing page and /fuentes content.
- P5 also asked for localStorage persistence, a "Reiniciar demo" link, reduced motion, layout from 1280 px and a count badge on "Pedidos en riesgo".

## Click-through (in the editor preview)
- Onboarding: example answers, "Usar datos de ejemplo", source map, summary, "Ver mi radiografía del día uno". Pass.
- /radiografia: 3 cards, teal only on conflicting values, `[FALTA: …]` tag, "Datos de ejemplo" badge. Pass.
- /pedidos: draft box, "Aprobar borrador" shows the toast, badge 3 to 2, "Volver a pendiente" restores it and the badge. Pass. The toast "Deshacer" click was not confirmed (the toast may have closed first).
- /reglas, /inicio, /fuentes: render with the specified content. Pass.
- Not checked by hand: rojo confirmation dialog, fast-approval warning, persistence after reload, 1280 px layout, reduced motion. Lovable reported these as done.

## Copy Lovable added (review)
- "Bolete lee una copia de tus archivos. Nada se modifica en el origen."
- Two re-confirmation drafts on /reglas.
- "Lo que Bolete lee" heading on /fuentes, "Solo lo que se salió de lo normal hoy." on /inicio.
- "Ver borrador" / "Ocultar borrador", "Cancelar" / "Aprobar", "Volver a pendiente".

## Engine sync (commit c80f4c9 in the Lovable repo)
- `src/engine/` is a copy of `engine/src` plus `prompts/contradiction-v1.md`, synced as-is and ignored by eslint.
- `src/lib/classify.functions.ts` ports `app/functions/classify.ts` as a TanStack server function. The key comes only from the server env.
- Onboarding with two uploaded files parses them in the browser, sends only candidate pairs, and maps the result to the UI items. A `.zip`, unreadable files or any LLM failure fall back to the seeded ledger with "No pude revisar tus archivos esta vez. Te muestro datos de ejemplo."
- Checks: tsc OK, vitest 15/15, build OK, server code absent from the client bundle. Preview: fictional files uploaded, the server function was reached and fell back because no key is set locally.

## Live run (2026-11-28, Lovable preview, fictional files)
- `GEMINI_API_KEY` set in Lovable by the owner.
- First run: `http_404`. `gemini-2.5-flash` is closed to new keys. Fix: default model `gemini-3.8-flash` (commit 1db89ef).
- Second run: aborted at 20 s. Fix: `thinkingLevel: "low"`, server timeout 28 s, engine timeout 30 s (commit b82d99c).
- Third run: 4.2 s, source live, 3 of 3 contradictions found (stock_short chat 1/row 2, qty_mismatch chat 3/row 4, date_conflict chat 2/row 3), conflict values correct, no sample badge.
- The same model and thinking fix went to `app/functions/classify.ts` here; app tests 20/20, typecheck OK.

## Spec check and second pass (2026-11-28, commit f8bfab0 in the Lovable repo)
Spec check before the pass: R1, R3, R5-R9, R11, R12 and L1, L3-L5 met. Gaps found:
- R2: an unreadable chat fell back silently; accepted formats were never shown.
- R4: missing CSV columns were not named in the UI.
- Items beyond three were dropped, not kept. `.zip` was accepted but never unpacked.

End-to-end bugs found in the local preview:
- The CSV slot showed the WhatsApp format message.
- An unreadable file still showed "Leí 1 chat y 1 planilla" and "Leído" in Fuentes.
- Inicio contradictions used their own decision keys, kept approved items, and let Aprobar skip the red-tier confirmation.
- Inicio named "Aceites del Norte"; the chat says "Aceites del Valle".
- Pedidos showed internal ids. The red-tier dialog always named Finanzas.
- Decisions and edited drafts are keyed by item id, which repeats across runs.

Fixed and added:
- Files are read and checked when picked: chat `.txt` or `.zip` (inflated in the browser, no dependency), CSV with its own message. Errors show accepted formats (R2) and missing columns (R4). Continuar waits for two readable files. A summary line per file ("15 mensajes de 6 personas, 25/11 al 27/11").
- Radiografía: plain reason for any fallback; items held beyond three behind "Guardé N más"; "Cómo lo revisé" with messages, rows, pairs sent, model, latency, tokens and prompt hash; "Descargar informe" (.md with citations).
- Pedidos: the draft is editable and copyable, approval also copies it; line number instead of id; second approver by kind.
- Inicio: lists only pending pedidos and links to Pedidos.
- A new result clears pedido decisions and edited drafts.
- Checks: tsc OK, vitest 29/29, eslint 0 errors.

Live run after the pass (local dev server, full seed `andina-chat.txt` + `andina-stock.csv`):
- 15 of 20 lines read as messages: system lines, `<Multimedia omitido>` and the deleted message excluded; the two-line message joined.
- 12 pairs sent, 5.5 s, 2053+426 tokens, 3 contradictions: chat 11/row 2 (rojo), chat 15/row 4, chat 13/row 3.
- A real deflate `.zip` built in the browser read correctly. A CSV without stock columns listed them and blocked Continuar.
- Editing a draft, approving, the red dialog, Inicio updating and persistence all passed.

## 2026-11-28: optionals

- T9 `.xlsx` (app ea044c6): own zip reader plus sheet XML reader (`src/lib/xlsx.ts`), no SheetJS. First worksheet via workbook rels, shared and inline strings, empty rows kept as blank CSV lines so row numbers match the spreadsheet, date serials in `fecha`/`date` columns turned into ISO dates. Output goes through the same `parseSheetCsv`. 5 tests with zips built in the test (stored and deflated entries).
- Voice answers for Myko (app cd3a4bb): mic button next to "Tu respuesta" using the browser's SpeechRecognition (es-419), hidden when unsupported. The UI says the browser may send audio to its dictation service; Bolete stores nothing. Local preview: with a stubbed recognizer the text fills the box; the real mic is blocked in the browser pane and shows "No tengo permiso para usar el micrófono." Real capture not verified.
- Live run on the local dev server with the seed stock sheet saved as a deflated `.xlsx` (shared strings, numeric cells, date serials) plus the seed chat: "Leí 16 productos, 7 con pedido de cliente" (same as the CSV); source `live`, gemini-3.8-flash, 5.4 s, 15 messages, 16 rows, 12 pairs; same 3 contradictions (chat 11/row 2, chat 15/row 4, chat 13/row 3 with date `2026-11-30` read from a serial).
- Construye en Público: 3 post drafts in `docs/build-in-public.md`. Miguel publishes.
- Checks: vitest 37/37, tsc OK, eslint 0 errors.
- Lovable preview check (cd3a4bb synced): "Responder con voz" button and dictation hint present on `/onboarding`. Same seed `.xlsx` plus chat uploaded there: "Leí 15 mensajes de 6 personas, 25/11 al 27/11" and "Leí 16 productos, 7 con pedido de cliente"; live run, gemini-3.8-flash, 5.25 s, 15 messages, 16 rows, 12 pairs, prompt `contradiction-v1`; same 3 contradictions (11/2 "12", 15/4 "30", 13/3 "2026-11-30"). With a stubbed recognizer the answer box fills with the dictated text. Real mic capture still not verified.

## V2 (2026-11-28)
- App commits: f38fa0e T10 pasted table / Google Sheets link · 6e58877 T11-T13 open promises, money at risk, wa.me link · 52c3858 T14 voice notes and photos from the chat zip · bdde2bf T15 compare with the previous upload · be2eac4 T16 Ask Bolete. Local checks: 71 tests pass, tsc clean, eslint 0 errors (6 pre-existing warnings).
- Lovable preview check, demo zip with media plus seed sheet, media reading on: 3 contradictions, S/ 531.40 at risk; item 02 cited from chat line 22, the transcribed voice note ("60 latas de leche evaporada, no 48").
- Ask Bolete live: "¿Cuántas latas de leche pidió Bodega Sur?" answered 48 in the sheet versus 60 by chat, cited "Planilla fila 9 · Chat línea 22".
- Compare live: re-upload with `andina-stock-day2.csv` showed "0 nuevas, 4 siguen, 1 resuelta" with the aceite ACE-900 · Bodega Sur item resolved.
- Not verified: the photo transcript (line 23) is not cited by any item, so it does not show on the page; real mic capture.
- V3 candidates: `docs/v3-backlog.md`.

## V3 (2026-11-28)
- App commits: 189bb80 T17-T22 corrected sheet, `.ics` reminders, dismiss with undo, transcripts listed, cost and time, re-read the Sheets link · 88b14c7 T23 client aliases · 869af94 T24 `price_mismatch` / `address_mismatch` with prompt `contradiction-v2` (chosen only when the sheet has a price or address column; v1 unchanged) · 3f81cf8 T25 several chat exports per review, citations name the chat file.
- Local checks: vitest 98/98, tsc clean, eslint 0 errors (6 pre-existing warnings). Tests use cassettes only.
- Cost line pricing source: Gemini Developer API pricing page, gemini-3.8-flash introductory rate until 2026-12-31.
- Lovable preview check (3f81cf8 synced): demo zip with media, plus `rutas.txt` added as a second chat, plus `andina-stock-day2.csv`, media reading on. Live run, 3 contradictions, S/ 374.40 at risk; citations read "Chat andina-chat-media.zip · línea 22". "Cómo lo revisé": 19 messages and 16 rows, 2 of 2 media read, 18 pairs, gemini-3.8-flash 5.0 s, "Revisé en 9.1 s · 5,818 tokens · ≈ US$ 0.007", prompt `contradiction-v2 · ce3e06cdbb6a` (the day-2 sheet has `precio`).
- Dismiss and undo on the preview: "No es una contradicción" hides item 01 and shows Deshacer; Deshacer brings it back.
- Not verified on the preview: the corrected sheet and `.ics` downloads (buttons present, files not downloaded; covered by tests), saving an alias, the Sheets re-read; real mic capture.

## Open
- Not published; hosting undecided.
- Repo visibility: private for now.
