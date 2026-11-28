# Research summary: Operations (Bolete)

Inputs: two Gemini Deep Research reports run by Miguel on 2026-11-27 from the prompts in `docs/research-prompts.md`. Sonnet subagents extracted them on 2026-11-27. The full extractions are in this folder:
- `01-ops-pain-extraction.md`: operations pain at LATAM SME distributors.
- `02-strategy-extraction.md`: Mycelium, competitors, differentiation.
- `03-prep-video.md`: what Mycelium said in the prep session (Gemini video summary).
- `04-sponsor-fit-extraction.md`: third report (2026-11-28): what Mycelium already ships, Human OS, the colony, ICP, a distributor ops day from published cases, and a redundancy check of our ideas.
- `05-code-and-tooling-check.md`: report 04 checked against Mycelium's two public repos (2026-11-28), plus Lovable credit, AI and upload limits from its docs.

**Reliability.** Nothing here was checked against primary sources. Most operational numbers come from vendors or single-firm theses. Treat them as direction, not as facts to quote in the pitch, unless the row says "official".

## 1. Pain evidence worth using

| Finding | Source (as cited) | Strength |
|---|---|---|
| Logistics costs 14.1% of sales for small firms and 16.3% for micro firms, vs 10.6–11.0% for medium and large firms. Only 23.4% of SMEs use order tracking. | DNP Encuesta Nacional Logística 2024, Colombia, >4,500 firms | Official |
| AI used in productive processes: 6.8% of small firms, 12.8% of medium, 27.6% of large. | CEPAL/CENIA ILIA 2026 | Official |
| ERPs are rare. SAP is used by 1.47% of SMEs and Odoo by 2.12%; "does not use one" is in the top ten. | Colombia ERP survey 2025 (n=287); BID 2026 | Medium |
| Unfulfilled sales fell from 20.4% to 7.0% after a daily stock report was posted in WhatsApp groups. | UPN thesis 2025, one Lima firm | Low (n=1) |
| Turnover is about 16% a year. A new hire takes 3–6 months to ramp up, at 50–70% productivity. | HR vendor; Peruvian secondary estimate | Low |
| Trust in fully autonomous agents fell from 43% to 27% in 12 months. | Capgemini, Jul 2025 (large firms) | Medium |

**What this means for the design.** The pain is real, but the strong numbers are about costs and low digitization, not about one specific workflow. The pitch should lead with the official numbers, and Rosa's story should carry the rest.

## 2. Constraints that change the design

- **WhatsApp.**
  - Groups are not synced by the Coexistence API, and the Groups API caps groups at 8 people.
  - Since 1 Oct 2026, replies beyond 1,000 a month are billed. Peru's rate is reported as far higher than Colombia's (unverified).
  - Unofficial bridges (Baileys and similar) risk a ban.
  - So the onboarding must not rely on a live WhatsApp connection. A **chat export file** (.zip/.txt) is the realistic day-one input.
  - Voice notes in an export have no transcript, so transcription is its own step.
- **Data on day one.**
  - Owners would grant, read-only: the catalog and price lists, stock Excel or CSV, open orders, routes and dispatch status, a business WhatsApp line, and SOPs.
  - They would refuse: tax credentials (Clave SOL, DIAN, e.firma), bank feeds, real margins, off-book records, and staff's personal phones.
  - This is the report's synthesis, not a survey.
- **Privacy law.** Peru DS 016-2024-JUS, Colombia SIC Circular 002/2024 and Mexico LFPDPPP 2025 all push toward impact assessments and data minimization. Voice counts as sensitive data in Mexico.
- **Mycelium's own stance.** "Drafts only, you send." The audit log is append-only and hash-chained, but only on hosted Team and Enterprise, not Personal (extraction 04). No per-action undo was found. Public pages show Bolete only as a one-line definition and a render in the press kit; its live or pilot status is unconfirmed (extraction 04 §4).
- **What Mycelium already ships (report 05, read from its public code).** WhatsApp via a live WhatsApp Web QR session or an MCP bridge; `/ingest-whatsapp` is private and no "Export chat" parser exists. `extract-rules-from-vault` is paid tier since v1.5.0. `cierre-de-llamada` gates by who sees a message and writes `[FALTA: …]` instead of invented figures. `check-rule-conflicts.py` compares Markdown rules only. The only undo is a developer CLI for session closes. `/rise` is a private morning ritual. No business spreadsheet ingest and no chat-versus-sheet cross-check exist. Report 04's registry-based version was wrong on four points (05 lists them).

## 3. What most teams will build (avoid)

1. A "chat with your docs" RAG.
2. A 24/7 WhatsApp FAQ or ordering bot (Meta restricted general bots in 2026 and added per-message fees).
3. A meeting or audio summarizer.
4. Invoice-photo OCR to Excel.
5. A KPI dashboard with text-to-SQL.
6. A "fully autonomous" agent colony that acts without approval.
7. A 6–7 step OAuth wizard before the first value. A 3-step tour completes about 72% of the time, a 7-step tour about 16% (blog data).

## 4. Differentiation chosen

The report ranked three hypotheses. Its scores are the model's own opinion and are not sourced:
1. **Day-one X-ray with no OAuth (H1).**
   - Rosa drops a WhatsApp chat export and her stock CSV, then answers 3 questions.
   - Bolete returns a map of where each piece of data lives, plus 3 findings. Each finding cites a chat line and a CSV row.
   - Connections come later.
2. **Contradiction ledger (H2).** Bolete cross-checks what the chats say against what the sheets say, and alerts only on contradictions. Every answer ends with a footer: *Verified / Assumed / Could not check*.
3. **Trust layer (H3).**
   - Actions have approval tiers by risk and show exactly what will be sent.
   - Each action has an undo.
   - A warning appears when approvals become rubber stamps.
   - This fills the undo gap in Mycelium's Amanita.

Also kept from the report:
- **Tribal rules (H4).** Captures informal rules, such as "client X only receives before 10:00" or "supplier Y gives credit if you call", with who said it and when.
- **Calm 7:00 brief (H5).** One message a day instead of a stream of alerts. Its "USD 0 Meta fee" claim is wrong: a proactive message needs a paid template.

**Redundancy check (extraction 04 §3).** H2, the contradiction ledger, is the only clean gap. H1 is new only in its sheet half and zero-IT setup. H3 is new only in impact tiers and undo. H4 overlaps `extract-rules-from-vault`; only the speaker quote, the client/product binding and expiry are new. H5 overlaps `/rise`, so it survives only as a shared exceptions view. `scope.md` revision 4 narrows each idea to its new part. Report 05 confirms all five against the code; H1 and H4 come out stronger than 04 said.

## 5. Corrections to the report

- The feasibility scores (8.5–9.5/10) ignore four limits:
  - transcribing audio;
  - Kapso's context cap;
  - the Alegra credentials;
  - that H2 with live connectors breaks H1's "no OAuth" story.
  In our prototype all data is mocked, so these limits do not block the demo. The pitch must still say which parts are simulated.
- Some figures in the strategy PDF are garbled: Microsoft and Gemini prices, the Meta savings, and the Granola row. Do not use them.
- The report says Mycelium's ICP is Fortune 100, hospitality and PE consulting firms, which contradicts the deck's "mipyme leaders". Treat this as unverified.

## 6. Open gaps

These items stay unverified, and the pitch must not depend on them:
- Bolete's real status at Mycelium (the third report could not read the deck or screens PDFs);
- Mycelium's pricing and ICP (sponsor-sourced only);
- what the private `/ingest-whatsapp` and paid `extract-rules-from-vault` do today;
- Lovable AI's per-call price;
- Meta's official per-country rates.

There is still no first-hand diary of an ops lead: extraction 04 §4 rests on vendor case studies and two Reddit snippets.
