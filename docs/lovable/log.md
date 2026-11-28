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

## Open
- Not published; hosting undecided.
- Repo visibility: private for now.
