# Bolete: specs, research and decisions

Second-brain repo for **Bolete, the operations agent of Mycelium**. Hackathon entry for 30X × Makers, challenge "Comienza con tu segundo cerebro" (Mycelium), area: Operations.

The app lives in [Trysac/bolete-operations-agent](https://github.com/Trysac/bolete-operations-agent). This repo holds everything that led to it: the brief, the research, the scope, the spec, the decisions and the build log.

All data is fictional: Distribuidora Andina, Rosa (operations lead), Celia, Bodega Sur and the other clients.

## Read in this order

1. `docs/hackathon-brief.md`: the challenge, the judging criteria and the rules, each fact with its source.
2. `docs/research/summary.md`: what deep research found about operations pain in small LATAM distributors, and what Mycelium already ships (`04-sponsor-fit-extraction.md`, checked against its public code in `05-code-and-tooling-check.md`).
3. `docs/scope.md`: the pitch, the persona (Rosa) and the MVP: day-one X-ray, contradiction ledger, client rules with proof, operations home, trust layer.
4. `SPEC.md`: numbered requirements (R1 to R46) and tasks (T1 to T43); tests in the app repo name the requirement they cover.
5. `docs/adr/`: ADR-001 (pure TypeScript engine, Lovable as UI shell), ADR-002 (UI built in code), ADR-003 (V4 design and wording).
6. `STATE.md`, `CHANGELOG.md`, `feature_list.json`: what is done, how it was checked, and what is not verified yet.

Also here: `docs/lovable/` (prompts and sync log with the Lovable project), `docs/v3-backlog.md`.

## How to verify

```sh
git clone https://github.com/Trysac/32-second-brain.git && cd 32-second-brain
npm ci
npm run verify    # typecheck, tests (engine and app) and build
```

Expected result: typecheck clean, 60 tests passing, build OK. Security notes: `docs/security-notes.md`.

## Versions

| Version | What it added |
|---|---|
| 0.1 | Engine: WhatsApp parser, stock CSV parser, candidate pairing, versioned prompt, run record, seeded fallback. |
| 0.2-0.3 | xlsx, pasted tables, Google Sheets links, voice notes and photos from the chat zip, soles at risk, WhatsApp links for approved drafts, price and address mismatches (`contradiction-v2`). |
| 0.4 | Oversold SKUs and overdue deliveries by plain rules, daily summary, eval set per prompt version, clients and history views, installable PWA, design pass (ADR-003). |
| 0.5 | Guided one-minute demo. |
| 0.6 | "Exportar a Mycelium": the review as an ai-brain-starter vault of Markdown notes. Live Gemini run checked on the seed (3 items in 5.7 s). |
| 0.7 | Real sheet formats (Peruvian numbers, Spanish headers, look-alike columns) and sample review history. |
| 1.0 | Closed 2026-12-14: model port with a keyless demo mode, Node build, end-to-end test. The live model is off on the public demo. |

## The early prototype in this repo

`engine/`, `app/`, `prompts/`, `seed/` and `runs/` are the first prototype (0.1), built before ADR-002 moved the UI to the app repo. The engine and the seed were carried over; the current code, prompts and tests are in the app repo. This copy is kept as the record of where it started.

```sh
just verify   # typecheck, tests and build of the early prototype
```

## How the work was run

Spec, then a failing test commit, then the code, then a fresh-context diff review, then the close in this repo (`STATE.md`, `feature_list.json`, `CHANGELOG.md`, `docs/lovable/log.md`). Tests never call the live model; they replay recorded answers.
