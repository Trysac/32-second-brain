# Scope proposal: Mycelium challenge, Operations area

Status: **proposal, awaiting Miguel's approval**. Nothing is built until he approves it.
Inputs: `docs/hackathon-brief.md` §3 (challenge and judging), §5 (PDF gaps), §6–7 (tools, area); `docs/research/summary.md` (deep research); `docs/research/03-prep-video.md` (what Mycelium said in the prep session); `docs/research/04-sponsor-fit-extraction.md` (what Mycelium already ships); `docs/research/05-code-and-tooling-check.md` (04 checked against Mycelium's public code, plus Lovable limits). Revision 5.

## 1. One-line pitch

The operations lead of a small LATAM distributor runs the day from WhatsApp, Excel and memory. Mycelium syncs live WhatsApp chats for a technical user; we start from the file any ops lead can export, and nothing in Mycelium checks what the chats promise against what the sheets say. Mycelium's agent **Bolete** does exactly that, with no IT setup. Rosa drops a chat export and her stock file, and in 10 minutes Bolete shows where her data lives and what contradicts what. From then on it flags only contradictions, cites the chat line and the sheet row, and drafts actions that she approves and can undo.

## 2. Persona (the pitch follows her)

**Rosa, operations lead at "Distribuidora Andina"** (fictional: 25 people, Lima, food and cleaning products, about 120 orders a day).
- Her sources are WhatsApp groups (clients, drivers, suppliers), Gmail (supplier invoices), a Google Sheet of daily orders, an Excel stock file, and a PDF price list.
- Her pain points:
  - She spends her morning asking "¿salió el pedido de X?".
  - Supplier delays surface only when a client complains.
  - New hires learn the job by interrupting her.

## 3. MVP: what the prototype shows

### A. Onboarding: "day-one X-ray" (core deliverable; neither Mycelium PDF has one)

It follows Mycelium's own planned sequence: Myko guides, sources connect, the brain forms, an interview, then agents open by role (video §3). What it adds is the operations content and real value on day one. (The guide's name is spelled "Myko" on Mycelium's site and press kit; the video summary wrote "Miko".)

Research basis:
- Mycelium wants it "superfácil… útil desde el día uno" and warns against handing over every agent at once (video §1–2).
- Live access to WhatsApp groups is not realistic: Coexistence does not sync groups, and messages are billed per message since Oct 2026 (summary §2).
- Mycelium's hosted onboarding needs admin OAuth plus an IT/legal memo, and the local starter needs the Claude Code CLI. A small distributor has no IT (extraction 04 §7).
- Mycelium's public starter reads WhatsApp through a live WhatsApp Web QR session or an MCP bridge; `/ingest-whatsapp` is a private connector. Nothing reads an "Export chat" file, and there is no business spreadsheet ingest (report 05, check 1). So the new parts are the export path, the sheet, the cross-check and zero IT.

1. **Myko asks 3 questions.** Role, worst recurring problem, and which chats and files run the day. Typed, or by voice with Sol (optional; see §5). Rosa says she runs operations, so **only Bolete opens**. The other agents stay closed until later.
2. **Connect sources, WhatsApp first.**
   - In the prototype, "connect WhatsApp" means uploading a chat export (.txt), so it works without the WhatsApp API.
   - Rosa also uploads her stock and orders sheets.
   - Bolete states what it will **never** ask for: tax credentials, bank access, margins, staff's personal phones.
3. **Source map.** Rosa watches the brain form: a map of where each piece of data lives (orders, stock, suppliers, routes, informal rules), who owns it, and the access rules per area.
4. **Day-one X-ray.** Before Rosa asks anything, Bolete shows 3 contradictions found in her own data. Example: "Pedido de Bodega Sur promete 40 cajas hoy; el Excel de stock tiene 12 (fila 88); el proveedor dijo 'llega el jueves' (chat, 26/11 18:42)". Each one cites the chat line and the sheet row. Missing data shows as `[FALTA: …]`, never as an invented figure, which is the rule Mycelium's `cierre-de-llamada` skill already follows.

This X-ray and the contradiction ledger are the only ideas with no counterpart in what Mycelium ships (extraction 04 §3). The pitch leads with them.

### B. Three daily use cases

| # | Question | What Bolete does | Prototype depth |
|---|---|---|---|
| 1 | "¿Qué pedidos de hoy están en riesgo y por qué?" | **Contradiction ledger.** Cross-checks orders, stock and supplier chats, and lists only the orders whose sources disagree. Each answer ends with *Verificado / Supuesto / No pude revisar*. It drafts the client message, which goes through the trust layer (below). | **Fully navigable** |
| 2 | "¿Cómo atiendo al cliente X?" (asked by a new hire) | **Client rules with proof.** Mycelium's `extract-rules-from-vault` mined tribal rules from Slack, Notion, GDocs and Markdown, but it is a paid-tier skill since v1.5.0 and not in the open starter (report 05, 2a). We cannot inspect it, so we claim only what the open starter lacks. Each rule (e.g. "solo recibe antes de las 10", "no acepta reemplazos") is bound to a client, product or route, quotes who said it and when, and asks for re-confirmation when it gets old or a chat contradicts it. | 2–3 screens |
| 3 | Rosa opens Mycelium in the morning | **Operations Home: exceptions and decisions.** A shared team view inside Celia's chief-of-staff Home, not a personal brief (`/rise` already covers that). It shows only exceptions: today's contradictions, late suppliers, rules to re-confirm. It passes the 1–3 decisions only Rosa can make to her morning focus, and never reads her Human OS data. Each item closes in one tap: approve the draft, assign it or snooze it. Nelly asked for a Home focused on pending items and critical decisions (video §1). | 2–3 screens |

**Trust layer (shown in use case 1, applies to all).**
- Base: Mycelium already gates actions by who sees them (`cierre-de-llamada`: client-visible is never sent automatically) and says "drafts only, you send". Bolete keeps that and adds two things that are missing (extraction 04 §3):
- **Operational impact tiers:**
  - grey: Bolete reads only;
  - blue: a reversible internal action, e.g. hold 12 boxes of stock for Bodega Sur, or a client draft that Rosa sends;
  - red: money or routes change, e.g. a credit note; needs explicit approval and names who else must agree.
- **One-tap undo** for every blue action, with exactly what will be sent or changed shown before approval. Mycelium's only undo is a developer CLI that rolls back a session close (report 05, 3e).
- Bolete warns when approvals look automatic.

Rules shown on every screen: **every answer cites its source**, **actions wait for human approval**, and **the memory belongs to the company**. All three are Mycelium's own promises (brief §5).

## 4. Out of scope

- Real integrations: WhatsApp, Gmail and Sheets are simulated with mock data.
- Live integrations beyond the two uploaded files.

**Decided (Miguel, 2026-11-28): real detection with a seeded fallback.** Contradiction detection runs for real on one uploaded chat export (.txt) plus one stock/orders CSV:
1. Both files are parsed in the browser, deterministically.
2. Only candidate pairs (chat lines that name a SKU or client found in the CSV) go to one Flash-class LLM call per run.
3. A seeded, pre-computed ledger sits behind the same screen; if the call fails or runs out of credits, the demo shows it, labelled as sample data.
4. CSV first; `.xlsx` is optional. The per-call AI price is unverified, so test it once early (report 05, check 2).
All other screens use mock data.
- Other areas, mobile apps and authentication.

## 5. Stack

| Need | Tool | Cost |
|---|---|---|
| Navigable prototype | Vite + React placeholder in `app/` (ADR-002); final UI shell in **Lovable Pro** (hackathon code, 100 credits) per ADR-001, engine synced in | Free |
| Brand look | Mycelium press kit (mycelium-ai.co/press) | Free |
| Runtime LLM (contradiction call) | Serverless function `app/functions/classify.ts` calling Gemini Flash with `GEMINI_API_KEY` from env (Miguel sets it); portable to a Lovable/Supabase edge function | Gemini free tier |
| Voice interview (optional) | **Sol AI Plus** (participant coupon) with LATAM voice | Free, first month |
| Mock data | Hand-written JSON for the Andina distributor, kept in this repo | Free |
| Pitch video | Screen recording plus voice-over | Free |
| Repo | This repo, made public before submission: README, flows, architecture, mock data | Free |

## 6. Demo plan (pitch of about 3 minutes)

1. **0:00–0:30.** Rosa's morning: 14 WhatsApp chats, an Excel file, a client complaint.
2. **0:30–1:30.** Onboarding: 3 questions, drop the chat export and the sheets, the source map, then the day-one X-ray with 3 contradictions.
3. **1:30–2:30.** Use case 1, end to end: the question, the contradiction ledger with sources, the drafted message, approval, undo.
4. **2:30–3:00.** A glimpse of use cases 2 and 3. Why it matters to Mycelium: Bolete has no screen or case in the deck and screens PDFs (brief §5), none on any public Mycelium page (extraction 04 §4), and no flow in the prep session (video §4). **"How we would launch it tomorrow"** (Nelly's question): a pilot with 3 distributors. Each one uploads a chat export and its sheets in the Bolete onboarding; there is no OAuth, no IT memo and no WhatsApp API. Bolete builds on what Mycelium already ships: its WhatsApp sync, the `cierre-de-llamada` approval gate and `[FALTA: …]` marker, the rule-conflict check and Celia's Home. Say clearly which parts are live (the contradiction check on the uploaded files) and which are simulated (everything else).

Scene texture comes from published distributor cases (extraction 04 §4): the 17:00 order cutoff, "¿dónde está mi pedido?" calls, and stock Excel that is out of date. Use them as story, not as statistics.

## 7. Timeline (deadline Sun 29 Nov, 12:00)

| When | Output |
|---|---|
| Fri night | Approve the scope, write the mock data, outline the flows in the README |
| Sat morning | Onboarding in Lovable (A1–A3) |
| Sat afternoon | Use case 1, fully navigable |
| Sat night | Use cases 2–3 and polish |
| Sun morning | Pitch video, make the repo public, submit by about 10:00 to leave a 2-hour buffer |

Construye en Público (optional): about 3 posts (Fri kickoff, Sat prototype, Sun demo). Miguel publishes them.

## 8. Mapping to the judging criteria

- **Impact (30%).** It fills Bolete's missing screen and the missing onboarding.
- **Innovation (20%).** The chat-versus-sheet cross-check has no counterpart in Mycelium. Onboarding needs no IT. Rules carry proof and expiry. Undo is new. It avoids the 7 obvious ideas in summary §3 and does not claim things Mycelium already has.
- **Technical viability (20%).** Real contradiction detection on the uploaded files, with a fallback. A coherent, navigable flow with sources, the Verified/Assumed footer, impact tiers and undo.
- **Implementation viability (20%).** It extends skills Mycelium already ships, named one by one. A pilot needs only file exports: no WhatsApp API and no ERP connector.
- **Presentation (10%).** A single persona, followed end to end.
