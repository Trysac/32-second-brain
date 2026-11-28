# Changelog

## 0.7.0 (2026-11-28)
- Sheets in real formats: accents and punctuation in headers, prefix matches (Cód., Saldo, Cant., F. entrega), thousands separators (1.200, "1,200", 2.500,50), trailing units (40 cajas); look-alike columns (client code, minimum quantity, delivered) are skipped. Chat lines with quotes in the author part are system messages (R45).
- /historial shows 4 sample reviews with a falling S/ trend when sample data is on and nothing is saved; never stored (R46).

## 0.6.0 (2026-11-28)
- "Exportar a Mycelium" on the x-ray: downloads `bolete-mycelium-<date>.zip`, an ai-brain-starter vault (Meta/Facts per rule, Meta/Exceptions per contradiction, Meta/Decisions per approved or discarded item, CRM per client, README), each note with YAML frontmatter and provenance; built in the browser, no new dependency, no LLM call (R43).
- Live Gemini analysis checked on the preview with the seed files: 15 messages, 16 rows, 13 pairs, 3 items in 5.7 s; the published URL needs Publicar (R44).

## 0.5.0 (2026-11-28)
- Guided one-minute demo on the sample data: 6 steps from the x-ray to sources, started from onboarding or the sidebar, ends on onboarding to upload real files; Esc closes; not persisted; no LLM call (R42).

## 0.4.0 (2026-11-28)
- Oversold SKUs and overdue deliveries, deterministic, outside the 3-item limit (R29, R30).
- Daily WhatsApp digest, shown before opening `wa.me` (R31). Eval set with precision/recall per prompt version over cassettes, baseline gate, capped live re-record script (R32).
- Clients view and review history with S/ at risk trend (R33, R34). Restock suggestion drafts (R35). Worksheet pick for multi-sheet xlsx (R36). Delete my data (R37).
- Responsive layout, keyboard access, skip link (R38). Installable PWA with offline sample data, only outside iframes (R39). Android share target (R40, phone check pending).
- Design and wording pass per ADR-003 (R41).

## 0.2.0-0.3.0 (2026-11-28)
- xlsx, pasted table and shared Sheets link; open promises, S/ at risk, WhatsApp link for approved drafts; voice notes and photos from the chat zip; compare with the previous upload; ask Bolete with citations; corrected sheet, reminders, dismiss with undo, cost; client nicknames; price and address mismatches (`contradiction-v2`); several chats per review (T9-T25).

## 0.1.0 (2026-11-28)
- Engine: WhatsApp parser, stock CSV parser, candidate pairing, prompt hash, run record, `detectContradictions` with seeded fallback.
- Seed: fictional Distribuidora Andina chat, stock sheet and ledger. Prompt `contradiction-v1`.
- App: onboarding, x-ray, ledger with tiers and approval, client rules, exceptions home, Mycelium theme (placeholder UI, see ADR-002).
- Classify function (Cloudflare Pages shape) with prompt hash check and run records; dev proxy in Vite.
