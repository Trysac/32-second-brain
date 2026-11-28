# Deep research prompts (Gemini Deep Research)

Purpose: gather the evidence we need before building, so the product solves a real operations problem and stands out on substance rather than polish. Miguel runs both prompts in Gemini. The results go to `docs/research/` and are checked before they change `docs/scope.md`.

---

## Prompt 1: Real operations pain at LATAM SME distributors

```
Act as a field researcher in B2B operations for Latin American SMEs. I am designing an AI agent that serves as "company memory" for the operations lead of a small or medium distributor (10–100 employees; food, cleaning or hardware products; Peru, Colombia, Mexico, Chile, Argentina, Venezuela). I need real evidence, not generic claims.

Investigate and answer with sources (URL + publication date for each claim):

1. Daily workflow: how a typical operations lead at these distributors handles orders, stock, suppliers, dispatch/routes and returns. Which tools they actually use (WhatsApp/WhatsApp Business, Excel/Google Sheets, local ERPs such as Alegra, Siigo, Bsale, Defontana, Contpaqi, Odoo; electronic-invoicing systems). How much happens in WhatsApp groups and voice notes.
2. Top recurring failures, quantified where possible: stockouts, late or wrong orders, supplier delays, delivery failures, returns, errors caused by data scattered across chats and spreadsheets. Costs (time per day, % of orders, lost sales) from surveys, studies, chambers of commerce, CEPAL/IDB/World Bank, or vendors (with their bias noted).
3. The literal questions an operations lead asks every day ("¿salió el pedido de X?", "¿cuánto stock queda de Y?", "¿qué proveedor está atrasado?"). Collect real wording from forums, Reddit, Facebook/LinkedIn groups, app-store reviews, YouTube comments, and case studies in Spanish and Portuguese.
4. Knowledge locked in people: how know-how is lost when someone leaves or a new hire joins (returns, special customers, informal supplier deals); evidence about onboarding new operations staff.
5. Adoption barriers for AI in these companies: trust, cost, connectivity, digital skills, data privacy (Peru Law 29733, Colombia Law 1581, Mexico LFPDPPP), fear of an agent acting on its own, WhatsApp Business API limits and costs for reading or sending messages.
6. Which data they would realistically grant access to on day one, and which they would refuse.

Output format:
- Executive summary (10 bullets max).
- A table: pain | evidence | source + date | strength of evidence (high/medium/low).
- 15–25 literal questions grouped by theme, each with its source.
- Explicit list of what you could NOT verify.
Rules: do not invent statistics; mark estimates as estimates; prefer sources from 2024–2026; separate vendor marketing from independent data.
```

---

## Prompt 2: Competitive landscape and real differentiation

```
Act as a product strategy analyst. I am competing in a hackathon challenge from Mycelium (mycelium-ai.co), an "AI OS" for SME leaders in Latin America. Its pieces are a company brain (memory of where each piece of data lives, queryable by any AI and owned by the company), "Human OS" and a colony of agents; one of them, "Bolete", covers operations. I must design the onboarding and the top 3 use cases for operations. Many other participants will use the same AI tools as me, so I need differentiation that delivers real value, not cosmetic novelty.

Investigate with sources (URL + date):

1. Mycelium itself: positioning, public product, founders' statements, AI Brain Starter (github.com/mycelium-hq/ai-brain-starter), target customers, pricing, what they say is missing.
2. Company-memory / enterprise-search / workplace AI: Glean, Notion AI, Guru, Dust, Microsoft 365 Copilot, Google Agentspace/Gemini Enterprise, Slack AI, Mem, Rewind/Limitless and others. For each: target customer, price, integrations (do they support WhatsApp?), onboarding approach, time to first value, and why they fit or fail LATAM SMEs.
3. Operations and WhatsApp-first tools for LATAM SMEs: e.g. Treinta, Bsale, Alegra, Kapso, Yalo, Truora, Leadsales, Chattigo, Botmaker, B2B ordering apps for distributors, route/dispatch software. What they automate, what they leave to humans, and where gaps remain.
4. Best practices for AI product onboarding in 2025–2026: interview-style onboarding, value on day one, proactive insights before the first question, progressive data connection, documented activation benchmarks.
5. Trust patterns for agents that act: source citations, human approval before actions, permission scopes per area, audit trails, undo. Which products do this well and what users say about it.
6. What is already commoditized (every "AI assistant" demo shows it) versus genuinely rare. Consider what an average hackathon team using ChatGPT, Claude or Gemini would propose for "AI memory for operations", and list those obvious ideas explicitly.

Output format:
- Competitor table: product | target | price | WhatsApp support | onboarding | key gap for LATAM SME operations | source + date.
- "Obvious ideas" list (what most teams will build) with why each is weak or saturated.
- 5–8 differentiation hypotheses, each with: the user value, evidence it matters, who already does it (if anyone), feasibility in a no-code prototype in 1 day, and how it maps to the judging criteria (sponsor impact 30%, innovation 20%, technical viability 20%, implementation viability for the sponsor 20%, presentation 10%).
- Ranking of the top 3 hypotheses with reasoning.
- Explicit list of what you could NOT verify.
Rules: do not invent facts, prices or features; mark unverified items; prefer sources from 2025–2026.
```

---

## Prompt 3: The sponsor's own view (Mycelium) and the real operations day

Why: the first two reports describe the market, but the jury is Mycelium. The 30% "challenge impact" criterion depends on what Mycelium already has and what it expects. Gaps found after reports 1–2 (`docs/research/summary.md` §6):
- the prep session video was never analyzed;
- Human OS and the `/setup-brain` interview were not read;
- AI Brain Starter already ships `/ingest-whatsapp`, so "drop a chat export" may not be new;
- there is no first-hand voice of an operations lead.

Run it in Gemini Deep Research. Attach both Mycelium PDFs (deck and product screens) and paste the video link.

```
Act as a product analyst preparing a hackathon entry for Mycelium (mycelium-ai.co), the sponsor and the jury. The challenge: design the onboarding and the top 3 daily use cases for one area of a small LATAM company; I chose operations (Mycelium's agent "Bolete"). Attached: Mycelium's deck and product-screens PDFs. Prep session video: https://www.youtube.com/live/XYckvsbDCeY . Open-source base: https://github.com/mycelium-hq/ai-brain-starter and https://mycelium-ai.co/es/primeros-pasos .

Answer with sources (URL, or video timestamp, or PDF page) for every claim:

1. The prep session video: summarize what the Mycelium speakers say they expect from participants, what a great submission looks like, what they want to avoid, any example persona or company, and every hint about judging. Quote key sentences with timestamps.
2. What Mycelium ALREADY ships (so I do not re-propose it): the /setup-brain interview (its questions and phases), the ingestion skills (/ingest-whatsapp, /ingest-gmail, /ingest-notion: input format, what they extract, limits), rituals (/rise, /journal, /sunday-review), the vault structure (how "where each datum lives" is stored), citations, approvals, audit log. Read the repo README, skills folder and docs.
3. Human OS: what it is, how it works, how it connects to agents. The "Floors", "Maitake", "Rise" concepts.
4. The colony: every agent named in the PDFs and site, its area, status (live, pilot, concept) and any screen shown. Everything said about Bolete.
5. Who Mycelium sells to today and who the challenge targets (mipyme leaders vs larger firms); reconcile any contradiction.
6. The real day of an operations or logistics lead at a 10–100 person LATAM distributor, from first-hand sources only (interviews, YouTube day-in-the-life videos, podcasts, forum posts by the people themselves, case studies with named companies): hour by hour, which chats and files they open, which decisions they make, which questions they ask colleagues. Quote their words in Spanish or Portuguese.
7. Given points 1–6: what is still missing in Mycelium for operations that an onboarding plus 3 use cases could fill, and which of these ideas would be redundant with what already exists: (a) onboarding from a WhatsApp chat export + stock sheet with no OAuth; (b) alerts only on contradictions between chats and sheets, with citations; (c) approval tiers by risk with per-action undo; (d) capturing informal "tribal" rules with who said them and when; (e) a single 7:00 daily brief.

Output: one section per point; a table "idea | already in Mycelium? (yes/partly/no + source) | gap it fills | risk of being redundant"; and an explicit list of what you could NOT verify or could not access (e.g. video without transcript).
Rules: never invent quotes or timestamps; mark inferences as inferences; separate Mycelium's own claims from independent evidence.
```
