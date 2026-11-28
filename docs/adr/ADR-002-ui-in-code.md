# ADR-002: Build the UI in code in this repo instead of Lovable

- Status: accepted (Miguel reviews at the end of the build)
- Date: 2026-11-28
- Supersedes: ADR-001 (UI shell part only; the engine decision stands)

## Context
- Miguel asked for the whole build to run unattended, with every decision that needs him batched at the end.
- Building in Lovable means driving his account through a browser, spending his credits on prompts, and screenshot-heavy loops: costly in tokens and not unattended.
- The brief allows "Figma, Lovable or any tool"; the submission needs a demo URL, a pitch URL and a public repo.

## Decision
- We will build the UI as a Vite + React + TypeScript app in `app/`, importing `engine/` directly, with one serverless function for the LLM call (Gemini Flash, key from env).
- Hosting and an optional Lovable mirror are deferred to Miguel at the end.

## Alternatives
- Lovable, as in ADR-001: rejected for now; needs Miguel's account and attention, and keeps two engine copies.
- Static app with the sample ledger only: rejected; Miguel chose real detection.

## Consequences
- + One engine copy, tested UI, fully unattended build, no Lovable credits spent.
- − Needs a host for the demo URL (Miguel's decision and account).
- − The Lovable Pro credits stay unused unless Miguel mirrors the UI later.
- Revisit when: Miguel wants the demo inside Lovable.
