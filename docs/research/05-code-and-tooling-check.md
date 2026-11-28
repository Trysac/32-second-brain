# Research 05: Code and tooling check

Checked 2026-11-28. Purpose: confirm or refute the registry-based claims in `04-sponsor-fit-extraction.md` §2–3 against the sponsor's actual public code, and check Lovable feasibility from official docs.

Sources read (raw files via the GitHub API, no clones):
- `mycelium-hq/ai-brain-starter` at `main` 69416b1 (MIT, 58 stars, 46 forks, last push 2026-11-27). 1,154 files; 38 `SKILL.md` files.
- `mycelium-hq/cierre-de-llamada` at `main` 5189463 (last push 2026-09-21). These are the org's only two public repos.
- GitHub code search (`org:mycelium-hq`) for names and keywords. Code search reads an index that may lag the latest push.

## Check 1. Claims vs code

| # | Claim in 04 | File + excerpt | Verdict |
|---|---|---|---|
| 1a | `/ingest-whatsapp` is a starter skill | `skills/_shared/connector_utils.py`: "deployed private connectors (ingest-linear, ingest-whatsapp) outside this repo" | **Wrong.** The skill is not in the public repo. It is a private (paid or hosted) connector. |
| 1b | Raw input transport | `scripts/whatsapp/sync.mjs`: "Connects to personal WhatsApp via QR code (WhatsApp Web protocol)" (Baileys library) | Public path = live WhatsApp Web session sync, **not** a `.txt`/`.zip` export. |
| 1c | Second transport | `hooks/whatsapp-mcp-auto-export.py`: a WhatsApp MCP read "schedule[s] a backgrounded vault export"; the daemon "stores them in SQLite" | MCP bridge + SQLite daemon (the wrapper script itself is outside the repo). |
| 1d | `.txt` export parsing | Search `"_chat.txt"` → 0 hits; no export parser in `scripts/extractors/` | **Not found.** No path from a WhatsApp "Export chat" file. |
| 1e | Groups vs DMs | `sync.mjs`: "--groups   # include group chats"; groups skipped by default | Confirmed. DMs by default, groups opt-in. |
| 1f | Voice notes | `sync.mjs` labels `'[Voice note]'` (no transcript); MCP hook: "with voice-note transcripts" | Transcripts only on the MCP path; plain sync marks them only. |
| 1g | Output location | `sync.mjs`: "Output: $VAULT_ROOT/🤖 AI Chats/WhatsApp/" (one Markdown file per contact) | **Wrong** in 04 (`External Inputs/<Source>/`). |
| 1h | Decision stubs on keywords | `scripts/extractors/whatsapp_chat.py`: `_DEFAULT_DECISION_TERMS` incl. "precio", "factura", "descuento", "devolución"; header: "Zero LLM" | Partly confirmed: it counts decision-term hits as metadata (regex). No decision-log write seen in the public extractor. |
| 2a | `extract-rules-from-vault` exists | `docs/RELEASES.md`: "This skill was removed in v1.5.0 as a paid-tier capability" | **Wrong for the public repo.** Removed; paid tier only. |
| 2b | What it extracted (historic) | same file: "finds recurring decision phrases, owner-of-process patterns, and template-shaped rituals" | Sources: "Slack, Notion, GDocs, or any markdown corpus". WhatsApp and sheets not named. |
| 2c | Output, review | same file: "draft `CLAUDE.md` entries, draft hookify rules" plus `REVIEW.md` checklist | Confirmed human review. Says "Drafts without provenance are a bug" — provenance yes. |
| 2d | Speaker quote, entity binding, expiry | Not in the release note; skill code no longer public | **Not found** (cannot be checked; code removed). |
| 2e | Rule conflicts (nearest public relative) | `scripts/check-rule-conflicts.py`: "Detect contradictions across codified rules"; `scripts/stale-rule-check.py` exists | Contradiction detection exists **between Markdown rules only** (`always X` vs `never X`, optional LLM mode). |
| 3a | `cierre-de-llamada` three tiers | `SKILL.md`: "Lo ve el cliente … **Nunca.**"; "Lo ve un compañero … pide un sí explícito"; "Solo lo ve el usuario … Ofrece, espera el sí, hazlo." | Confirmed. Tiers by **who sees it**, not by impact. |
| 3b | `[MISSING: ...]` rule | `SKILL.md`: "Si un dato no está, escribe `[FALTA: qué preguntar]`. Nunca lo adivines." | Rule confirmed; **marker is `[FALTA: ...]`** (Spanish), not `[MISSING]`. |
| 3c | Unlockable by user? | "Esta regla no se puede desbloquear con permiso del usuario." | Confirmed: client-visible sends are never allowed. |
| 3d | Undo in `cierre-de-llamada` | grep `undo/deshacer/revert` → 0 hits | Not found. |
| 3e | Undo elsewhere | `scripts/undo-last-close.py`: "rollback the most recent session close"; "never deletes content" | **New fact:** a CLI undo exists, but for the vault's session-close cascade, developer-facing (Python, `--yes`). No per-action, non-technical undo. |
| 4a | Spreadsheet/CSV/Excel ingest | Only CSV parser: `services/health-mcp/parse_csv.py` (Apple Health, lab CSV). `.xlsx` appears only in a file-extension list (`scripts/vault_maintenance.py`). `docs/BUILD_STANDARDS.md` uses `openpyxl` to **write** financial output. | **Not found** for business data. No stock/order sheet ingest. |
| 4b | Chat vs tabular cross-check | Search "contradiction" (23 hits): rule conflicts, `sunday-review` hallucination audit (claims vs vault text), a team-workflows note on inconsistent market-size numbers. None compares chat lines with sheet rows. | **Not found. Nothing does this.** |
| 5a | `/rise` output | `skills/rise/SKILL.md`: saves `<save_path>/<Month YYYY>/<YYYY-MM-DD> Rise.md` with `floor:`, optional `hrv:`, `sleep_hours:` | Confirmed private, personal (Floor, health, priorities, intention). |
| 5b | Rise sweeps pending items | Step 4.7 sweeps "session notes, monitor alerts and yesterday's calendar BEFORE ranking" | New detail: Rise already surfaces pendings, but for one person's to-do file. |
| 5c | Shared/team ops brief | `skills/for-my-team/SKILL.md` explains the team install ("a different install with four pre-decisions"); `for-teams/` holds docs | **Not found** as a shared ops exceptions brief. Team mode is advisory docs. |
| 6 | Agent name | Code search "Myko" → 0, "Miko" → 0, "Bolete" → 0 across `mycelium-hq` | Neither spelling is in the code. Myko stays sourced from the press kit / site only. |

Corrections to 04: (1a), (1g), (2a), (3b) are wrong as stated there; (1b–1d) resolve the "transport unverified" flag.

## Check 2. Lovable feasibility

All facts read 2026-11-28 through a fetch agent. Pages: [plans-and-credits](https://docs.lovable.dev/introduction/plans-and-credits), [pricing](https://lovable.dev/pricing), [AI](https://docs.lovable.dev/integrations/ai), [Cloud](https://docs.lovable.dev/integrations/cloud), [Supabase](https://docs.lovable.dev/integrations/supabase), [storage](https://docs.lovable.dev/features/storage.md). The plans page was partly truncated; items from its tail are marked UNVERIFIED.

**Credits** (plans-and-credits, pricing)
- A credit is "the unit Lovable uses to measure and pay for usage across your workspace"; it covers build, chat, Cloud, AI gateway and connectors.
- Build (Default) mode is usage-based. Doc examples: "Make the button gray" 0.50; "Remove the footer" 0.90; "Add authentication" 1.20; landing page with images 2.00 (pricing page: 1.70).
- Plan mode: 1 credit per message. Chat messages: "typically a fraction of a credit"; exact figure UNVERIFIED.
- Pro adds 5 daily build credits (reset 00:00 UTC, expire same day). Unused monthly credits roll over while subscribed. Pro's monthly amount was not on the pages read; we use the 100 already on the account.

**Estimate for 12–15 screens** (our estimate, not a Lovable figure)
- Assume one 2–3 credit scaffold prompt per screen group, then 2–3 edits per screen at 0.5–1.2 each: about 15 × (1 + 2 × 0.9) ≈ 40–55 credits.
- Add 20–30 for fixes, upload/parsing logic and one LLM integration. Total ≈ 60–85 of 100, plus 10 daily credits over Sat–Sun.
- **Fits**, if prompts are batched (several screens per prompt, a written spec pasted once) and Plan mode is used sparingly. Risk: debugging loops on parsing are the usual overrun.

**Runtime LLM** (AI page)
- Yes: "AI calls run through a secure backend function that Lovable creates for you". Use cases listed include summarize/answer and "Classify, route, and score".
- Models listed include Gemini 3.8 Flash, Gemini 3.1 Flash Lite, GPT-6 Astra/Luna, and Claude models (Haiku 5.5, Sonnet 5.5, Opus 5.5) for apps created from 2026-05-13.
- Free allowance on Pro: a 4-credit monthly AI grant, "Temporary offering, subject to change", no rollover. Also a 20-credit monthly Cloud grant.
- Beyond that: rates "are based on the underlying provider model costs"; per-call price UNVERIFIED (one summary said USD 0.25/credit on Pro, UNVERIFIED). Out of credits returns HTTP 402.
- Alternative in the docs: call a provider API from an edge function with our own key stored as a secret. Then the LLM is billed by that provider, not in Lovable credits (Cloud compute still counts).

**File upload and parsing**
- Storage: Lovable creates buckets and upload flows; default 2 GB per upload (storage page). Supabase free tier: 50 MB per file.
- Browser parsing of `.txt` / `.csv` / `.xlsx`: **no doc mention** (no papaparse, SheetJS or accepted-type list). UNVERIFIED as a Lovable feature; it would be ordinary npm code requested in a prompt. A `.txt` read with `FileReader` and a CSV parse are low risk; `.xlsx` adds a library and is the riskier one. Accept CSV first.

## Implications

**(a) Does the `scope.md` differentiation survive the code check?**
1. **Day-one X-ray from a chat export + stock sheet, no IT setup — survives, and more strongly than 04 said.** The public starter needs a live WhatsApp Web QR session (Baileys) or an MCP bridge with a SQLite daemon, plus the Claude Code CLI. `/ingest-whatsapp` is private. Nothing reads an "Export chat" `.txt`. The sheet half is wholly new. Fix the pitch: do not say "Mycelium already ingests exports"; say "Mycelium syncs live chats for a technical user; we start from the file any ops lead can export".
2. **Contradiction ledger (chat promise vs sheet row, dual citation) — survives intact.** The only contradiction tooling compares Markdown rules with each other, or assistant claims with vault text. No business CSV/Excel ingest exists. This is still the lead.
3. **Impact tiers + one-tap undo — survives.** `cierre-de-llamada` tiers are by audience, never by operational impact. The only undo is a developer CLI for session closes. Credit for the overlap: say our blue tier matches their "lo ve el cliente: nunca". Use their marker `[FALTA: ...]` in Spanish copy, not `[MISSING]`.
4. **Client rules with speaker proof and expiry — survives better than 04 said.** `extract-rules-from-vault` is not public (paid tier since v1.5.0) and never listed WhatsApp or sheets as sources. Public code has stale-rule checks but no entity-bound, speaker-quoted, expiring rule. Keep the claim narrow: we cannot inspect the paid skill, so say "not in the open starter".
5. **Shared ops exceptions Home — survives as a team artifact.** `/rise` is a private Floor/health ritual that already sweeps one person's pendings. Do not pitch "a morning summary"; pitch "a shared exceptions view built from contradictions".
6. **Naming:** "Myko" appears nowhere in code; keep it sourced to the press kit.

**(b) Real contradiction detection on one uploaded chat export + one CSV within budget?**
- **Feasible, with limits.** Parse both files in the browser (deterministic), send only candidate pairs (chat lines that mention a SKU/client found in the CSV) to one LLM call via Lovable AI with a Flash-class model. One call per demo run keeps AI cost small, but the 4-credit AI grant is temporary and the per-call price is unverified, so test it once early.
- Fallback that costs no Lovable AI credits: an edge function calling Gemini with our own key as a Lovable secret (never in client code or the repo).
- Guard the demo: ship a seeded sample run (pre-computed ledger) behind the same screen, so the live call is a bonus, not a single point of failure. Accept CSV; treat `.xlsx` as optional.
- Build budget: the ~60–85 credit estimate already includes this. The main risk is parsing debug loops, not the LLM.
