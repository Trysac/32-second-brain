# Scope proposal: Mycelium challenge, Operations area

Status: **proposal, awaiting Miguel's approval**. Nothing is built until he approves it.
Inputs: `docs/hackathon-brief.md` §3 (challenge and judging), §5 (PDF gaps), §6–7 (tools, area).

## 1. One-line pitch

The operations lead of a small LATAM distributor runs the day from WhatsApp, Excel and memory. Mycelium's agent **Bolete** learns the operation during a 10-minute onboarding. From day one it answers "what is at risk today and why", citing its sources, and acts only after she approves.

## 2. Persona (the pitch follows her)

**Rosa, operations lead at "Distribuidora Andina"** (fictional: 25 people, Lima, food and cleaning products, about 120 orders a day).
- Her sources are WhatsApp groups (clients, drivers, suppliers), Gmail (supplier invoices), a Google Sheet of daily orders, an Excel stock file, and a PDF price list.
- Her pain points:
  - She spends her morning asking "¿salió el pedido de X?".
  - Supplier delays surface only when a client complains.
  - New hires learn the job by interrupting her.

## 3. MVP: what the prototype shows

### A. Onboarding (core deliverable; neither Mycelium PDF has one)

1. **Interview.** Bolete asks 5 short questions: role, team, daily decisions, worst recurring problem, tools. This can also be done by voice with Sol (optional; see §5).
2. **Source map.** The user connects or declares sources: WhatsApp, Gmail, Sheets and Excel. Bolete shows a **map of where each piece of data lives** (orders, stock, suppliers, routes) and who owns it, with access rules per area.
3. **Day-one screen.** Before Rosa asks anything, Bolete shows 3 findings taken from her own data, for example "4 pedidos de hoy en riesgo" or "el proveedor Z lleva 3 entregas tarde este mes". Each finding cites its source.

### B. Three daily use cases

| # | Question Rosa asks | What Bolete does | Prototype depth |
|---|---|---|---|
| 1 | "¿Qué pedidos de hoy están en riesgo y por qué?" | Cross-checks the order sheet, stock and supplier WhatsApp messages. Lists the at-risk orders, each with a reason and a source. Drafts a message to the client, which Rosa approves before it is sent. | **Fully navigable** |
| 2 | "¿Qué proveedor nos falló más este mes y cuánto nos costó?" | Ranks suppliers by delays and links them to lost or late orders. Suggests a backup supplier. | 2–3 screens |
| 3 | "¿Cómo se procesa una devolución?" (asked by a new hire) | Builds the steps from past chats and emails, cites them, and names who to ask. | 2–3 screens |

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
| Voice interview (optional) | **Sol AI Plus** (`<participant coupon>`) with LATAM voice | Free, first month |
| Mock data | Hand-written JSON for the Andina distributor, kept in this repo | Free |
| Pitch video | Screen recording plus voice-over | Free |
| Repo | This repo, made public before submission: README, flows, architecture, mock data | Free |

## 6. Demo plan (pitch of about 3 minutes)

1. **0:00–0:30.** Rosa's morning: 14 WhatsApp chats, an Excel file, a client complaint.
2. **0:30–1:30.** Onboarding: the interview, the source map, then the day-one screen with 3 findings.
3. **1:30–2:30.** Use case 1, end to end: the question, the at-risk orders with sources, the drafted message, approval.
4. **2:30–3:00.** A glimpse of use cases 2 and 3, why it matters to Mycelium (it gives Bolete a face), and how to pilot it.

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
- **Innovation (20%).** Proactive findings on day one, plus WhatsApp-native operations knowledge.
- **Technical viability (20%).** A coherent, navigable flow with sources and approvals.
- **Implementation viability (20%).** It extends an existing agent on the AI Brain Starter base.
- **Presentation (10%).** A single persona, followed end to end.
