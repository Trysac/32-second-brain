# ADR-002: Build the UI in code in this repo instead of Lovable

- Status: accepted, amended 2026-11-28 (Miguel reviews at the end of the build)
- Date: 2026-11-28
- Amends: ADR-001 (UI shell part). Lovable stays the final UI shell per ADR-001; this ADR only covers the unattended build.

## Context
- Miguel asked for the whole build to run unattended, with every decision that needs him batched at the end.
- Building in Lovable means driving his account through a browser, spending his credits on prompts, and screenshot-heavy loops: costly in tokens and not unattended.
- The brief allows "Figma, Lovable or any tool"; the submission needs a demo URL, a pitch URL and a public repo.

## Decision
- Amendment: the code UI in `app/` is a placeholder for the unattended build. The final UI is built in Lovable (ADR-001) and `engine/` is synced into it as-is, so `engine/` stays free of framework code and the Gemini call sits behind `LlmPort` in a small adapter (`app/functions/classify.ts`) that ports to a Lovable/Supabase edge function.
- We will build the UI as a Vite + React + TypeScript app in `app/`, importing `engine/` directly, with one serverless function for the LLM call (Gemini Flash, key from env).
- Hosting and an optional Lovable mirror are deferred to Miguel at the end.

## Alternatives
- Lovable, as in ADR-001: rejected for now; needs Miguel's account and attention, and keeps two engine copies.
- Static app with the sample ledger only: rejected; Miguel chose real detection.

## Consequences
- + One engine copy, tested UI, fully unattended build, no Lovable credits spent.
- − Needs a host for the demo URL (Miguel's decision and account).
- − The Lovable Pro credits stay unused unless Miguel mirrors the UI later.
- Revisit when: Miguel starts the Lovable build of the final UI (decision pending).
