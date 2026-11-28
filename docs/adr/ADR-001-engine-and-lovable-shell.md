# ADR-001: Pure TypeScript engine in this repo, Lovable as UI shell

- Status: accepted
- Date: 2026-11-28

## Context
- The deliverable is a navigable prototype; the judges score technical and implementation viability (40% together). Contradiction detection must run for real on an uploaded chat export and CSV (`docs/scope.md` rev 5, §4).
- Lovable builds UI fast (~60–85 of 100 credits for 12–15 screens) but debugging parsing logic through prompts burns credits (report 05, check 2).
- The repo profile requires test-first code, recorded LLM fixtures, versioned prompts and a run ledger.
- Deadline: Sun 29 Nov 2026, 12:00. One person.

## Decision
- We will write the parser, candidate matcher, detection and run record as a pure TypeScript package in `engine/`, test-first with Vitest and cassettes, behind an `LlmPort`.
- We will build every screen in Lovable and copy `engine/src` into the Lovable project as `src/engine/` with `scripts/sync-engine.mjs`. The only adapter there is one edge function that implements `LlmPort` and appends a `RunRecord` to a `runs` table.
- One LLM call per run, temperature 0, prompt `prompts/contradiction-v1.md` by id and hash; a seeded ledger is the fallback for any failure.

## Alternatives
- Everything in Lovable — rejected: no tests on the core, parser debugging costs credits, and the logic is invisible in this repo.
- A local backend (Node/Python server) — rejected: adds hosting and a second deploy for one function; Lovable's edge function covers it.
- Mock only — rejected by Miguel on 2026-11-28: weaker on technical viability.

## Consequences
- + The core is tested and readable in the public repo; the judges see the real logic.
- + The demo survives a failed call, out-of-credit (HTTP 402) or no network.
- − Two copies of the engine (this repo and the Lovable repo); the sync script is the only allowed way to update the Lovable copy.
- − Lovable's GitHub sync creates its own repo (UNVERIFIED whether it can attach to an existing one), so the submission links this repo and the Lovable demo URL.
- Revisit when: the Lovable copy drifts from `engine/`, or a single call costs more than 1 credit.
