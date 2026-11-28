# Extraction 04: Sponsor fit (Prompt 3)

Extracted 2026-11-28 from a Gemini Deep Research report. Structure follows the numbered asks of Prompt 3 in `docs/research-prompts.md`. Only new or contradicting facts relative to `summary.md` are stressed.

## 1. Source and reliability note

- File: `Mycelium Bolete Operations Analysis.pdf` (Gemini Deep Research output, about 1,300 text lines, 76 numbered citations).
- **The report could not read the four inputs we most needed**: the prep-session video, the deck PDF, the product-screens PDF, and the GitHub repo and `/es/primeros-pasos` pages. Ask 1 is therefore empty, and Mycelium's own deck is not reflected anywhere.
- Mycelium facts come from the sponsor's own site pages (press, teams, security, trust), third-party skill registries (mcpmarket, skillsdirectory, skills.rest, toolai.io) and GitHub issues seen through search indexes. No `SKILL.md` was read verbatim. Treat them as secondhand descriptions of the code.
- Operational "first-hand" evidence is mostly vendor case studies. The report says so itself.
- Text extraction garbled several tables (colony roster, setup-brain phases, ideas table). Flags are marked **[GARBLED]**.
- Strength tags: official / first-hand / vendor / model opinion / uncited. "vendor (sponsor)" means Mycelium describing itself. "vendor (registry)" means a third-party skill listing.
- Nothing was checked against primary sources by us.

## 2. Findings per Prompt 3 ask

### Ask 1. Prep session video

Not covered. The video, transcript, quotes, timestamps, example persona and judging hints were not retrieved. The report tells the reader to watch it directly. (The video is analysed in `03-prep-video.md`.)

Only context found, from event listings (hack0.dev, hackathon.30x.com, luma):

| Finding | Source cited | Strength |
|---|---|---|
| Session "Conoce Mycelium" led by co-founder Nelly Ortiz on 2026-11-23, 18:00-19:00 Bogota/Lima. The report only infers it is the video we linked. | hack0.dev event page | vendor (organizer) |
| Dates match our brief: kickoff Fri 27 Nov 17:00, submission Sun 29 Nov 12:00, Demo Days 30 Nov-1 Dec, winners 2 Dec. | hack0.dev, hackathon.30x.com | vendor (organizer) |
| Organizer rules: "functional, real-world projects" from partner companies; winners evaluated for direct implementation with the companies; any AI code tools allowed; repos must be public during review. | hackathon.30x.com | vendor (organizer) |
| "Inferred jury preferences" (four items: persistent plain-text memory, no invented figures with a `[MISSING: ...]` marker, draft-only external actions, anti-hype natural LATAM Spanish). The report labels this inference from the press kit and the `cierre-de-llamada` skill. | press kit; skillsdirectory | model opinion |
| Press kit forbids "LinkedIn-influencer tone" copy. | mycelium-ai.co/press | vendor (sponsor) |

### Ask 2. What Mycelium already ships

| Finding | Source cited | Strength |
|---|---|---|
| `ai-brain-starter`: MIT, local Markdown/Obsidian vault, needs Claude Code 2.1.133+ and a paid Claude plan. 56 stars, 44 forks. 38 security-scanned skills. Two public repos: `ai-brain-starter` and `cierre-de-llamada`. | toolai.io; skillsdirectory author page | vendor (registry) |
| "Four moving parts": vault as ground truth; pre-write hooks (frontmatter, timezone, task fields); bi-temporal rule lineage (written vs last verified) with an 80%-confidence promotion loop; session lifecycle that cascades decisions into vault files. | README excerpts via toolai.io, mcpmarket | vendor (registry) |
| `/setup-brain`: opens with language choice; at least 24+ numbered phases. Verified only: priority framework (three questions: hard deadline? someone blocked? moves top goal?), core folders, root `CLAUDE.md` with a `## Vault Map`, hooks, journal install, optional founder-audit email at phase 24.4. Phases 6-9, 11-17, 19-24.3 and verbatim prompts are unverified. **[GARBLED]**: the phase table rows are scrambled. | CHANGELOG, GitHub issue #5, `/diagnose` skill | vendor (registry) |
| Ingest skills share one pattern, writing normalized Markdown to `External Inputs/<Source>/`: whatsapp, gmail, notion, github, slack, linear, youtube (plus health). `/ingest-whatsapp` handles DMs and group threads, resolves contact names, writes decision-log stubs on keywords, syncs daily. **Raw input transport (SQLite, MCP or .txt export) is unverified**, as are message, size and voice-note limits. | mcpmarket whatsapp-context-ingest | vendor (registry) |
| `/ingest-gmail`: label/search query, 500-character body truncation. No Excel/CSV/Sheets ingest skill found in any registry. Connectors can fail silently (exit 0 with 0 items), tracked in `/diagnose` check 14b. | mcpmarket; skillsdirectory `diagnose` | vendor (registry) |
| Rituals: `/rise` (morning, private: emotional Floor, HRV and sleep, impact/urgency/effort ranking, one intention); `/journal` (capture-first contract, Floor tagging); `/sunday-review` (chains weekly, patterns, hygiene, claude-md-drift into one note; flags open loops and cross-document rule conflicts). Localization bugs on Spanish Windows vaults (issues #393, #394, #525). | mcpmarket; GitHub issues | vendor (registry) |
| **`extract-rules-from-vault`** parses Slack exports, Notion, Drive and Markdown vaults for tribal knowledge, decision authorities, process owners and SOPs, and drafts rules under human review. | mcpmarket vault-rule-extractor | vendor (registry) |
| Citations: site claims answers "carry citations back to source"; `cierre-de-llamada` quotes transcripts verbatim and uses `[MISSING: ...]`. No skill cites across spreadsheet rows plus WhatsApp lines (the report's gap claim, not proof). | /personal, /press; skillsdirectory | vendor (sponsor/registry) |
| Approvals, three layers: (1) admin OAuth plus a 5-step IT/legal memo with EN/ES templates; (2) `cierre-de-llamada` three-tier visibility gate: client-visible = never send, even if told; teammate-visible = draft, show text, explicit yes; user-only = offer, wait for yes, execute; (3) pre-write hooks and a one-screen install consent. | /security; skillsdirectory | vendor |
| Audit log: hosted **Team and Enterprise only (not Personal)**; per-tenant append-only `audit-log.jsonl`, hash-chained, admin export, starts at OAuth install. | /security | vendor (sponsor) |
| Trust Center disclosures: shared US infrastructure (Fly IAD), software-level multi-tenancy, no SOC 2 Type II (targeted 2027), no pen test, no ISO 27001, no BYOK, no VPC/on-prem, no SAML/SCIM. Mycelium's own May 2026 comparison scores itself 5/8 and admits hosted storage is not fully customer-owned. | /trust, /security, /comparison | vendor (sponsor) |
| Hosted platform is invite-only. | mycelium-ai.co | vendor (sponsor) |

### Ask 3. Human OS

Mostly unverified: `/es/humanos`, `/find-your-floor` and the Substack essays failed to load.

| Finding | Source cited | Strength |
|---|---|---|
| Human OS is a private personal layer (emotional state, habits, journaling, biometrics), isolated from company operations. | press kit | vendor (sponsor) |
| "Floors" come from the High-Rise framework: about 150 emotions on 34 floors (grew 16, 22, 34; **[GARBLED]** arrows lost in extraction). Surfaces in `/find-your-floor`, `/rise` and `/journal` tagging. Not the same as the "Forest Floor" brand palette (#FBF9F6, #556746). | Substack (not read); /press | vendor (sponsor) |
| Maitake is the life and executive coach agent (rise, journal, patterns, reviews). Every Teams seat gets it privately. Chaga is the health coach. | /press, /teams | vendor (sponsor) |
| Hosted: separate per-user JWT scope blocks admins and colleagues from personal sources; 7-day export-and-delete on departure. Cross-scope reads are blocked. | /security | vendor (sponsor) |
| Myko routes the day: 6:30 Rise, daytime company agents, 22:04 journal. The report advises Bolete to hand only 2-3 blockers to the morning focus and never read Floors or health data; that part is its inference. | homepage | vendor / model opinion |

### Ask 4. The colony

- Press kit lists **18 agents**: Myko plus 17 specialists and Amanita (security layer). Homepage and /personal list only 15 and omit Bolete, Chaga and Geo.
- Confirmed status on /teams: Celia (Chief of Staff) live; Cordy (Engineering and IT) live; Truffle (Sales) "in your pilot"; Maitake included privately. Geo (Travel) is "render in production / coming soon". Statuses for the other agents, **including Bolete**, were not confirmed.
- **[GARBLED]** The roster table lost its column alignment. Name-to-area pairings beyond those above (Spore marketing, Reishi finance, Morel research, and the data, brand, writing, social, HR and legal agents) are not reliable, and "Mane" cannot be placed. Do not quote agent-to-area mappings from this report.
- **Bolete, everything verified**: name, area "Operations", tagline "Runs day-to-day, keeps the wheels turning.", and a 3D render (`mycelium-bolete.jpg`) on /press. No operations skill, workflow or screen on any accessible page. Strength: vendor (sponsor). Deck and screens PDFs unread, so screens may exist there.
- Homepage disclaims its walkthrough: "The day is an illustration, not a customer." (homepage, vendor sponsor).
- Visible screens: Myko 22:04 journal, Celia 14:15 inbox with 3 drafted replies, Spore "drafts waiting for your OK", Maitake 6:30 Rise. No Bolete screen.

### Ask 5. Who Mycelium sells to

| Finding | Source cited | Strength |
|---|---|---|
| Press kit targets "Fortune 100 enterprises" plus a hotel ICP track. | /press | vendor (sponsor) |
| Founder's PE consulting site: PE portfolios; 15-25K diagnostic, 6-16 week install, up to 400K/year platform fee. | diazroa.com/private-equity | vendor (sponsor) |
| Hosted pricing: Personal 19 USD/month annual (23 monthly); Teams 25 per user per month annual (30 monthly); Enterprise pilots at 2-15 and 16-50 seats. Invite-only. | /personal, /teams, /enterprise | vendor (sponsor) |
| 30X cohorts and open-core: 30X claims 3,100+ alumni; Mycelium self-reports 900+ installs. Independent proxies are small (56 stars; 4 installs / 179 views on skillsdirectory). | 30x.com, Luma, skillsdirectory | vendor / first-hand data |
| Reconciliation (the report's inference): enterprise gates (SOC 2 etc.) are not cleared, so Mycelium uses the LATAM hackathon and mipymes as a proving ground that later feeds PE and enterprise. | /trust, /security | model opinion |

### Ask 6. Real day of an operations lead

See section 4. Short answer: no continuous first-hand diary exists in the report. It has named-company case studies, mostly vendor-written, and two Reddit snippets.

### Ask 7. Gaps and ideas (a)-(e)

Gaps the report names (all are its inference from absence in registries):
1. No spreadsheet (Excel/CSV) ingestion and no chat-vs-sheet reconciliation.
2. Setup friction: hosted needs an OAuth plus a 5-step IT/legal memo; local needs the Claude Code CLI. Small distributors have no IT.
3. No operational-impact tiers (credit notes, stock holds, route overrides) and no non-technical per-action undo. Existing tiers gate by who can see the action, not by impact or reversibility.
4. No entity-bound, expiring operational micro-rules with verbatim speaker attribution.

The report's own blueprint (model opinion; illustrative, not a Mycelium ask): a 10-minute zero-OAuth seed from `_chat.txt` plus `inventario.xlsx`, building an `Operations/` section in the Vault Map and a day-one contradiction audit; a 07:00 contradiction-only dispatch radar; a client-query copilot with ops risk tiers and undo (Tier 1 reversible internal ops, Tier 2 financial/routing escalation); a 16:30 pre-cutoff reconciliation that promotes micro-rules into expiring bi-temporal rules.

## 3. Redundancy table: ideas (a)-(e)

Our verdict is stricter than the report where its own evidence says "no engine exists". All evidence is third-party description of the code, not the code.

| Idea (Prompt 3 label) | Report's call | Our verdict | Evidence |
|---|---|---|---|
| (a) Onboarding from a WhatsApp chat export + stock sheet, no OAuth | Partly | **Partial** | `/ingest-whatsapp` exists (raw transport unverified: DB, MCP or .txt). `cierre-de-llamada` works from pasted files without connectors. No Excel/CSV ingest skill found; hosted onboarding needs admin OAuth plus an IT/legal memo. The sheet half and the guided ops onboarding are new. The chat-import half is not. |
| (b) Alerts only on chat-vs-sheet contradictions, with citations | Partly | **New** at its core | Nothing cross-checks chat promises against tabular rows. `sunday-review` and bi-temporal lineage only detect conflicts between Markdown rules; Morel and `cierre-de-llamada` cite text only. Components (citations, `[MISSING]`, exception-only tone) exist. The report calls it the "highest-differentiation wedge"; its evidence is absence from registries. |
| (c) Approval tiers by risk with per-action undo | Partly | **Partial; undo is new** | Tiers already ship (`cierre-de-llamada`: client/teammate/user-only), plus "Drafts only, you send", hooks, and a hash-chained audit log (Team/Enterprise only). No impact thresholds and no per-action undo found. Pitching "3 approval tiers" generically collides; impact-based tiers plus one-tap undo does not. |
| (d) Tribal rules with who said them and when | Partly, high overlap | **Partial, high overlap** | `extract-rules-from-vault` mines tribal knowledge, owners and SOPs (Slack/Notion/Drive, human review). Bi-temporal lineage stamps written and verified dates. `/ingest-whatsapp` makes decision stubs. Not shown: per-rule verbatim speaker quote, entity binding (client/SKU/route), expiry review. Only that slice is new. |
| (e) A single 7:00 daily brief | Partly | **Partial; shared ops brief is thin** | `/rise` and Maitake's 6:30 Rise is a private personal ritual; Celia already has an inbox card. A shared, team-visible ops exception brief is not shown, but a generic "7:00 summary" duplicates Rise. Value only if contradictions-only. |

Net: (b) is the one clean gap. (a) and (d) survive only if narrowed (the sheet half; the provenance and expiry slice). (c) survives on undo and impact tiers. (e) is weakest alone.

## 4. First-hand day of an operations lead

**Reliability.** The report states no single source gives an hour-by-hour log. Five of six named cases are vendor-published (Vreo.net, Agendor, OptimoCamino, SimpliRoute, Drivin), so they emphasise pre-software pain. The hourly table in the report is a **composite** with its own [Verified]/[Inference] tags; do not present it as a real diary. Headcounts are confirmed only for La Tiendita (30) and Novello (10 internal, 3 field, 2 prospecting). Tabernero (>200) and Asertia (82 daily routes) are above the 10-100 range. **[GARBLED]**: the composite table lost its column alignment.

Concrete moments (source and strength after each):
- **Order re-typing and stale Excel (La Tiendita, Mexico City, 30 staff).** Orders arrive by WhatsApp and phone and are retyped; Excel stock is out of date; supplier POs go by WhatsApp or email with no confirmation. Staff lost 12 hours a week on 50+ calls a day. Vreo.net case study. vendor.
- **Questions asked, same source:** "¿dónde está mi pedido?", "¿cuánto debo?", "envíame mi factura". vendor (client wording as published).
- **Order cutoff (Tabernero, Peru).** Fernando Herrera, logistics head: "El corte de pedido era hasta las 5 de la tarde" (Drivin case study). People sorted orders until 22:00-23:00, then picked and packed overnight. vendor.
- **Live visibility need (same source).** Herrera: "no puedes estar hoy perdiendo tiempo en saber dónde está un pedido." vendor.
- **Returns tied to ETA (Asertia, Ecuador).** Juan Andrade, operations manager: returns averaged 4.5% in 2021; "reducir los retornos en un 30%" since Jan 2022 (Drivin). vendor.
- **Spreadsheets plus WhatsApp Web (Novello Import, Brazil).** Many separate sheets, ten internal reps on WhatsApp Web; reps schedule next-day tasks before leaving; Monday pipeline review. Guilherme Augusto, analyst, Agendor blog. vendor.
- **Tribal memory (Chia Graal, via OptimoCamino).** Routes, drivers and zones lived in one person's head. vendor. No quote.
- **Paper maps and printed sheets (Insitu, Sibyl Vane, Plasticos Beraca, via OptimoCamino).** Three staff on routing at Insitu; printed delivery sheets without proof at Sibyl Vane; no shared proof-of-delivery photos at Beraca. vendor.
- **Truck load planning (Algramo, Chile, SimpliRoute).** About 15 trucks and 300 SKUs each; Cristian Valdes, chief of logistics. vendor.
- **End-of-day stock reconciliation (r/VagasArrombadas, Brazil).** Former small gas-distributor worker: "bater o estoque" at the end of the day after taking orders by hand. first-hand (anonymous Reddit, snippet only).
- **Solo warehouse lead (r/empleos_AR).** New hire says he works with no one beside him. Snippet truncated, thread unread. first-hand (snippet only).
- **Job postings (Mexico, Lima).** Mon-Fri 8:30-18:00 plus Saturday morning; Excel, WhatsApp Business, ERP/GPS, route supervision. Indeed, SimplyHired. uncited as day-in-life (secondary).

Not obtained: YouTube day-in-the-life videos and podcasts; Laboratorios Torbol and Market Distribuidora cases (page load failed); full Reddit threads. The hour windows (06:30 pre-dispatch, 08:30-14:00 firefighting, 14:00-17:00 supplier chase, 17:00+ cutoff and close) are inference anchored on the cases above.

## 5. Contradictions with summary.md and scope.md

1. **Audit log.** `summary.md` §2 treats Amanita's append-only audit log as a general Mycelium feature. The report says it is hash-chained and exists only on hosted Team/Enterprise, not Personal, and begins at OAuth install. This matters for how we describe the trust layer.
2. **ICP.** `summary.md` §5 calls the Fortune 100 claim unverified. The report adds sources (press kit, founder PE site, pricing) and a plausible reconciliation. It confirms the claim exists on Mycelium's own pages, still without the deck.
3. **Tribal rules (scope §3B, case 2).** Scope presents tribal rules as new. The report finds `extract-rules-from-vault` already mines tribal knowledge and SOPs. Overlap is high; only speaker quote, entity binding and expiry look new.
4. **Daily brief and Home (scope §3B, case 3).** `/rise` and Maitake's 6:30 ritual already exist and Celia already has an inbox card. Scope says Mycelium "asked for exactly this kind of Home" (video §1); the report cannot confirm that, having never seen the video. Resolved: `03-prep-video.md` §1 records Nelly asking for a Home focused on pending items and critical decisions (17:44–18:10), so scope keeps the claim, citing the video.
5. **"No OAuth" onboarding (scope §3A).** `/ingest-whatsapp` already ingests chat threads. The local starter requires the Claude Code CLI and hosted needs admin OAuth. So "no OAuth" differentiates against hosted onboarding, but "drop a chat export" alone is not new.
6. **Trust layer (scope §3).** Scope says it fills the undo gap. The report agrees on undo, but shows tiers exist (client-visible is never auto-sent). Our "blue = draft Rosa sends" matches it. Our red tier is new only if tied to financial/ops impact.
7. **Agent name.** Before scope revision 4, scope and `03-prep-video.md` wrote "Miko"; the report (from the press kit and site) writes **Myko**. Resolved in revision 4: all docs now use Myko, and `03-prep-video.md` explains the spelling. The report never mentions Sol.
8. **Bolete status.** Agrees with `summary.md` (one-line definition only). New detail: Bolete is missing from the homepage and /personal rosters (15 listed vs 18 in the press kit).
9. **Hackathon rules.** Confirms `scope.md` on public repo and dates. Adds that winners are evaluated for implementation with the partner companies, which supports the "how we would launch it" beat.

No contradiction on dates or the stack.

## 6. Implications for scope

**Keep**
- **Contradiction ledger and day-one X-ray (§3A step 4, case 1).** The only idea with no counterpart in Mycelium (section 3, idea b). Lead the pitch with chat promise vs sheet row, dual citation and a `[MISSING]` marker, which matches the `cierre-de-llamada` stance against invented figures.
- **Chat export plus stock sheet as the day-one input.** Keep it, but pitch the sheet half and the zero-IT setup as the new part. Say plainly that Mycelium already ingests WhatsApp chats.
- **Draft-only, human-approved, cited answers.** Matches "Drafts only, you send" and the rule that nothing client-facing is auto-sent.
- **Persona and cadence.** The cases back the 17:00 cutoff, the "¿dónde está mi pedido?" calls and the stale-Excel moment (section 4). Use them as scenario texture, not as statistics (vendor wording).

**Change**
- **Trust layer.** Re-frame from "approval tiers" to "operational impact tiers plus one-tap undo". Name Mycelium's visibility gate as the base we extend, and make undo the novelty. Show one reversible internal action (stock hold) and one escalated one (credit note).
- **Tribal rules (case 2).** Narrow to what looks missing: verbatim speaker quote, client/SKU/route binding and an expiry or re-verify prompt. Cite `extract-rules-from-vault` as the base.
- **Operations Home (case 3).** Position it as a shared ops exception view that passes 2-3 decisions to the lead's personal focus, with no Human OS data. Drop the claim that Mycelium asked for it unless `03-prep-video.md` supports it.
- **Framing for the sponsor.** Present the entry as extending `ai-brain-starter`, `cierre-de-llamada` and Amanita into Bolete, naming the shipped skills. This serves the implementation-viability criterion.
- **Pilot story.** The local starter needs the Claude Code CLI and the hosted brain is invite-only plus OAuth. The pilot with three distributors must say how the files reach Bolete.

**Drop or de-emphasise**
- Standalone "tribal rules" and standalone "7:00 brief" as headline features. Both overlap shipped work (ideas d, e).
- Any wording that implies Mycelium has no WhatsApp ingestion.
- Claims about Mycelium's pricing, ICP or Bolete status beyond "one-line definition and render" (sponsor-sourced and partly unverified).

**Open**
- Check Bolete screens in the deck and product-screens PDFs (unseen by the report) before claiming Bolete has no flow. Resolved: `hackathon-brief.md` §5 records our own reading of both PDFs (2026-11-27): Bolete has no screen and no case there.
- Verify the raw transport of `/ingest-whatsapp`. If it already takes a `.txt` export, say so in the pitch.
