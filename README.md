# Bolete

Operations agent for a small distributor (hackathon entry, 30X x Makers, Mycelium "segundo cerebro").
Rosa uploads a WhatsApp export (.txt) and a stock sheet (.csv). Bolete shows at most 3 contradictions
between what was said in the chat and what the sheet says, each citing the chat line and the sheet row.

All sample data is fictional (Distribuidora Andina, Rosa, Celia).

## Flow

1. Onboarding: three questions, two uploads, or "Usar datos de ejemplo" (works offline).
2. X-ray: up to 3 contradictions with quote, chat line, sheet row, confidence and tier (gris, azul, rojo).
3. Ledger: draft message per item, approve (azul reversible with undo, rojo needs a confirmation checkbox).
4. Rules of clients and exception inbox (simulated data in this version).

If the model call fails, times out or returns something invalid, Bolete falls back to the seeded
result and labels it "Datos de ejemplo". Chat and sheet are parsed in the browser; only candidate
pairs travel to the classify function.

## Layout

- `engine/`: parsing, candidate pairing, prompt hash, schema validation, `detectContradictions`. See `engine/README.md`.
- `app/`: Vite + React UI (`src/`), Cloudflare Pages Function `functions/classify.ts`.
- `prompts/contradiction-v1.md`: versioned prompt, referenced by hash.
- `seed/`: fictional chat, stock sheet and precomputed ledger.
- `runs/runs.jsonl`: append-only run records (model, tokens, latency, prompt hash). Local only.

## Commands

```
just verify      # typecheck + all tests + app build
just test        # all tests
npm run dev -w app
```

Tests never call a live LLM; they use recorded cassettes.

## Deployment notes

- Set `GEMINI_API_KEY` (and optionally `GEMINI_MODEL`, default `gemini-2.5-flash`) as an environment secret on the host. The function reads it only at runtime; it is never in the repo.
- `functions/classify.ts` imports the prompt with `?raw`. The Pages bundler must support text imports; this is an assumption not yet verified on Cloudflare.
- In dev, `vite.config.ts` serves `/classify` with the same handler and appends run records to `runs/runs.jsonl`.
- Fonts load from Google Fonts; offline the UI falls back to system fonts.
- Nothing is deployed or pushed by this build.
