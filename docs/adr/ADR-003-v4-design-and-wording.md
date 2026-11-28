# ADR-003: V4 design and wording direction

- Status: accepted (2026-11-28)
- Context: V1–V3 work, but the judges score impact (30%), a "clear and coherent" prototype (20%) and presentation (10%). A walk through every screen of the Lovable preview on 2026-11-28 (desktop 1568 px and 375 px, sample data) found the problems below. No new research was needed; brand values come from `docs/research/06-export-format-and-brand.md`.

## Audit findings (preview, sample data)

| # | Screen | Finding | Severity |
|---|---|---|---|
| A1 | All | The header says only "Mycelium AI"; the product name Bolete appears nowhere above the fold. | High |
| A2 | Onboarding 1 | The first screen asks "¿Cuál es tu rol?" before saying what Bolete does. No promise, no outcome. | High |
| A3 | Radiografía | S/ 739.00 at risk is body-size text. The money, the strongest hook, is not the visual anchor. | High |
| A4 | Radiografía | Each item's only action is "No es una contradicción". The useful next step (draft, approve) lives on another page. | High |
| A5 | Radiografía | One long column: items, promises, Ask Bolete, aliases and three downloads stacked with equal weight. | Medium |
| A6 | All | Dates in ISO ("2026-11-30") inside Spanish sentences. | Medium |
| A7 | Inicio | "Home de Celia" while the signed-in user is Rosa, and Celia is also a seller in the chat. "Human OS" is internal jargon. "Home" is English. | High |
| A8 | Inicio | "Aprobar / Asignar / Posponer" on every row, including a late supplier, where "Aprobar" means nothing. | Medium |
| A9 | Pedidos | "Acción reversible" and "Requiere aprobación explícita" are system words; the confidence row looks like a clickable segmented control but is read-only. | Medium |
| A10 | Reglas | Title reads "¿Cómo atiendo al cliente X?" with a literal X. | High |
| A11 | Fuentes | The source map renders broken (one line, no nodes) at 1568 px. Sources that were never uploaded are listed as if read. | High |
| A12 | All | At 375 px the sidebar stays fixed and the page scrolls sideways (R38). | High |
| A13 | All | Disabled buttons and meta text (≈11–12 px) are faint; small mono text is hard to read on a projector. | Medium |
| A14 | All | The "Edit with Lovable" badge shows on the preview. Hiding it is a Lovable project setting (Miguel). | Low |

## Decision

1. **Identity.** Header: "Bolete" wordmark with a small original mushroom-cap mark (inline SVG, moss) and "en Mycelium AI" as a quiet suffix. Never copy the Mycelium logo.
2. **Promise first.** Onboarding step 1 opens with one line: "Cruzo tu chat de WhatsApp con tu planilla y te digo qué pedido va a fallar, con la línea y la fila." plus three outcome chips (contradicciones citadas, S/ en riesgo, borradores listos), then Myko's questions.
3. **Money is the anchor.** Radiografía and Inicio open with a KPI strip: S/ en riesgo (display size, Inter Tight), contradicciones, promesas abiertas, pedidos vencidos, sobreventas. Each item card shows a kind chip (Stock corto, Fecha, Cantidad, Precio, Dirección) and its S/ at the top right.
4. **One primary action per card.** "Ver borrador" (primary) and "No es una contradicción" (quiet). Downloads and the daily digest move to one "Llévalo contigo" action bar under the items.
5. **Order of the Radiografía.** KPI strip, 3 items, held items, action bar, then "También vi" (promises, overdue, oversold, restock), then Ask Bolete, then settings (aliases) inside a collapsed section.
6. **Navigation.** Sidebar: Inicio, Radiografía, Pedidos en riesgo, Clientes, Historial, Reglas, Fuentes. Under 768 px it becomes a top bar with a menu button; content is one column; citation pairs stack.
7. **Wording rules (Rosa's words).** Spanish only ("Inicio de operaciones", never "Home"); dates as "vie 27/11"; "Se puede deshacer" and "Necesita tu aprobación" instead of tier jargon; confidence as a read-only label with a one-line reason; dynamic titles ("¿Cómo atiendo a Bodega Sur?"); no "Human OS"; breadcrumb "Mycelium › Operaciones". Row actions match the row: suppliers get "Escribir al proveedor / Asignar / Posponer".
8. **Sources.** Fix the map; files read are solid, sources not uploaded are dashed and labelled "Por conectar".
9. **Readability.** Body 15–16 px; meta never under 13 px; disabled buttons keep 4.5:1 text contrast; visible focus ring in moss; skip link; `prefers-reduced-motion` turns off the reveal delays.
10. **Brand guard.** Teal (`--signal`) only on the conflicting values inside citations. No exclamation marks, no em dashes, calm tone.

## Consequences

- R41 and T38 in `SPEC.md`; every changed string is listed in the V4 build log in `docs/lovable/log.md`.
- Seed names stay as they are (tests and cassettes cite them); only UI chrome changes.
- A14 needs Miguel in the Lovable settings.
