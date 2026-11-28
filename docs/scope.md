# Scope proposal: Mycelium challenge, Operations area

Status: **proposal, awaiting Miguel's approval**. Nothing is built until he approves it.
Inputs: `docs/hackathon-brief.md` §3 (challenge and judging), §5 (PDF gaps), §6–7 (tools, area); `docs/research/summary.md` (deep research, revision 2).

## 1. One-line pitch

The operations lead of a small LATAM distributor runs the day from WhatsApp, Excel and memory. Mycelium's agent **Bolete** needs no connections to start. Rosa drops a chat export and her stock file, and in 10 minutes Bolete shows where her data lives and what contradicts what. From then on it flags only contradictions, cites the chat line or sheet row, and drafts actions that she approves and can undo.

## 2. Persona (the pitch follows her)

**Rosa, operations lead at "Distribuidora Andina"** (fictional: 25 people, Lima, food and cleaning products, about 120 orders a day).
- Her sources are WhatsApp groups (clients, drivers, suppliers), Gmail (supplier invoices), a Google Sheet of daily orders, an Excel stock file, and a PDF price list.
- Her pain points:
  - She spends her morning asking "¿salió el pedido de X?".
  - Supplier delays surface only when a client complains.
  - New hires learn the job by interrupting her.

## 3. MVP: what the prototype shows

### A. Onboarding: "day-one X-ray" with no connections (core deliverable; neither Mycelium PDF has one)

Research basis: live WhatsApp group access is not realistic (Coexistence does not sync groups; per-message fees since Oct 2026), and long setup wizards lose users (summary §2–3).

1. **Three questions.** Role, worst recurring problem, and which chats and files run the day. Typed, or by voice with Sol (optional; see §5).
2. **Drop files, no OAuth.** Rosa uploads a WhatsApp chat export (.txt) and her stock and orders sheets. Bolete states what it will **never** ask for: tax credentials, bank access, margins, staff's personal phones.
3. **Source map.** A map of where each piece of data lives (orders, stock, suppliers, routes, informal rules), who owns it, and the access rules per area.
4. **Day-one X-ray.** Before Rosa asks anything, Bolete shows 3 contradictions found in her own data. Example: "Pedido de Bodega Sur promete 40 cajas hoy; el Excel de stock tiene 12 (fila 88); el proveedor dijo 'llega el jueves' (chat, 26/11 18:42)". Each one cites the chat line and the sheet row.

### B. Three daily use cases

| # | Question | What Bolete does | Prototype depth |
|---|---|---|---|
| 1 | "¿Qué pedidos de hoy están en riesgo y por qué?" | **Contradiction ledger.** Cross-checks orders, stock and supplier chats, and lists only the orders whose sources disagree. Each answer ends with *Verificado / Supuesto / No pude revisar*. It drafts the client message, which goes through the trust layer (below). | **Fully navigable** |
| 2 | "¿Cómo atiendo al cliente X?" (asked by a new hire) | **Tribal rules.** Answers from rules mined from chats (e.g. "solo recibe antes de las 10", "no acepta reemplazos"), with who said each and when. A rule can be confirmed or marked outdated, so the knowledge stays when people leave. | 2–3 screens |
| 3 | 7:00 a.m., before Rosa asks | **Calm brief.** One daily message: today's contradictions, late suppliers, and one decision for her. It replaces 14 chats. It builds on the daily stock report that cut unfulfilled sales from 20.4% to 7.0% at one Lima firm (summary §1, low evidence). | 2–3 screens |

**Trust layer (shown in use case 1, applies to all).**
- Approval tiers by risk:
  - grey: Bolete reads only;
  - blue: a draft that Rosa sends;
  - red: changes data, needs explicit approval.
- Every action shows exactly what will be sent or changed, and can be undone.
- Bolete warns when approvals look automatic.
- This matches Mycelium's "drafts only, you send" and fills its undo gap (summary §2).

Rules shown on every screen: **every answer cites its source**, **actions wait for human approval**, and **the memory belongs to the company**. All three are Mycelium's own promises (brief §5).

## 4. Out of scope

- Real integrations: WhatsApp, Gmail and Sheets are simulated with mock data.
- A real LLM backend, unless there is time left. The deliverable is no-code, and the prototype replaces the repo.
- Other areas, mobile apps and authentication.

## 5. Stack

| Need | Tool | Cost |
|---|---|---|
| Navigable prototype | **Lovable Pro** (hackathon code, 100 credits) | Free |
| Brand look | Mycelium press kit (mycelium-ai.co/press) | Free |
| Voice interview (optional) | **Sol AI Plus** (participant coupon) with LATAM voice | Free, first month |
| Mock data | Hand-written JSON for the Andina distributor, kept in this repo | Free |
| Pitch video | Screen recording plus voice-over | Free |
| Repo | This repo, made public before submission: README, flows, architecture, mock data | Free |

## 6. Demo plan (pitch of about 3 minutes)

1. **0:00–0:30.** Rosa's morning: 14 WhatsApp chats, an Excel file, a client complaint.
2. **0:30–1:30.** Onboarding: 3 questions, drop the chat export and the sheets, the source map, then the day-one X-ray with 3 contradictions.
3. **1:30–2:30.** Use case 1, end to end: the question, the contradiction ledger with sources, the drafted message, approval, undo.
4. **2:30–3:00.** A glimpse of use cases 2 and 3; why it matters to Mycelium (Bolete is only a one-line definition today); how to pilot it with a chat export and no integration work. Say clearly that the data is simulated.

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
- **Innovation (20%).** Bolete alerts on contradictions, not on everything. Onboarding needs no connections. Tribal rules keep their lineage. It avoids the 7 obvious ideas in summary §3.
- **Technical viability (20%).** A coherent, navigable flow with sources, the Verified/Assumed footer, approval tiers and undo.
- **Implementation viability (20%).** It extends an existing agent on the AI Brain Starter base. A pilot needs only file exports: no WhatsApp API and no ERP connector.
- **Presentation (10%).** A single persona, followed end to end.
