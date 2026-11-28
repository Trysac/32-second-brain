# Lovable prompt pack: Bolete final UI

Sent in order to one Lovable project. One prompt is about one credit, and fixes cost more, so each prompt carries a full screen spec. The data is fictional (Distribuidora Andina). The engine (`engine/`) is synced in later. Until then, every screen uses the seeded ledger below. Log each prompt sent and the credits left in `docs/lovable/log.md`.

## P1. Foundation, brand and navigation

```
Build a Spanish-language web prototype called "Bolete", an operations agent inside Mycelium AI (a company "second brain"). Desktop first, no auth, no backend yet; all data is local mock data in src/data/.

Brand (strict):
- Colors: background #FBF9F6, card surface #F6F2EB, text #15140F, dark canvas #0B0A07, accent moss #556746, accent light #A8B59A. Signal teal #5EEAD4 is used ONLY to highlight a detected contradiction, nowhere else.
- Fonts: Inter Tight for headings, Inter for body, JetBrains Mono for citations (chat line numbers, sheet rows).
- Tone: calm, precise. Never use exclamation marks or em dashes in any copy.
- Generous whitespace, rounded 12px cards, thin 1px borders in #A8B59A at 40% opacity.

Layout: left sidebar with the Mycelium wordmark (text only, "Mycelium AI") and nav items: "Inicio", "Radiografía del día uno", "Pedidos en riesgo", "Reglas de clientes", "Fuentes". Top bar shows the user "Rosa · Operaciones · Distribuidora Andina".

Every screen ends with a footer strip with three fixed statements: "Cada respuesta cita su fuente", "Las acciones esperan tu aprobación", "La memoria es de la empresa".

Create empty routed pages for each nav item for now, plus an onboarding flow at /onboarding that is shown first.
```

## P2. Onboarding (L1)

```
Build the /onboarding flow as 4 steps with a progress indicator.

Step 1 "Myko te pregunta": Myko (Mycelium's guide, show a simple round moss-colored avatar with the letter M) asks 3 questions, one at a time, as chat bubbles with a text input: "¿Cuál es tu rol?", "¿Cuál es el problema que más se repite en tu día?", "¿Qué chats y archivos mueven tu día?". Prefill example answers when the user clicks "Usar respuestas de ejemplo": "Jefa de operaciones", "Pedidos prometidos sin stock", "El grupo de pedidos de WhatsApp y el Excel de stock". After answering: "Según tu rol, abro solo a Bolete. Los demás agentes quedan cerrados por ahora."

Step 2 "Conecta tus fuentes": two drop zones, "Chat de WhatsApp exportado (.txt o .zip)" and "Planilla de stock (.csv)", plus a secondary button "Usar datos de ejemplo". Show a short help line: "En WhatsApp: chat > ⋮ > Más > Exportar chat > Sin archivos". Below, a card "Bolete nunca te pedirá": claves tributarias, acceso al banco, márgenes, teléfonos personales del equipo. If a file has the wrong format show: "No reconozco este formato. Acepto exportaciones de WhatsApp de Android o iPhone en español."

Step 3 "Mapa de fuentes": an animated map (nodes and edges, moss colors) that forms in about 2 seconds: nodes Pedidos (Planilla de pedidos, dueña Rosa), Stock (Excel de stock, dueño Almacén), Proveedores (WhatsApp proveedores), Rutas (WhatsApp choferes), Reglas informales (WhatsApp clientes). Each node shows its source and owner, and a small "acceso: Operaciones" tag.

Step 4 button "Ver mi radiografía del día uno" goes to /radiografia.
```

## P3. Day-one X-ray and ledger (L2, L3)

```
Create src/data/ledger.ts with exactly these 3 contradictions (keep the Spanish text as is) and build two screens.

1) id c-m11-2, kind stock_short, tier azul, confidence verificado. Summary: "El chat confirma 40 cajas de aceite vegetal 900ml para Bodega Sur y la planilla tiene 12 en stock." Chat citation: line 11, Celia, 26/11 08:05, quote "Bodega Sur tiene confirmadas sus 40 cajas de aceite vegetal 900ml para mañana viernes, sin falta." Sheet citation: row 2, sku ACE-900, producto Aceite Vegetal 900ml, stock 12, cliente Bodega Sur, pedido 40, fecha_entrega 2026-11-27. Missing: "cantidad que llega el jueves". Draft: "Hola, te confirmamos 12 cajas de aceite vegetal mañana y el resto apenas llegue el proveedor. ¿Te parece bien?"
2) id c-m13-3, kind date_conflict, tier azul, confidence verificado. Summary: "Minimarket Los Pinos pidió el arroz extra antes del viernes y la planilla promete la entrega el 2026-11-30." Chat: line 13, Minimarket Los Pinos, 26/11 09:30, "Necesito el arroz extra 1kg antes del viernes, por favor." Sheet: row 3, ARR-1K, Arroz Extra 1kg, stock 420, Minimarket Los Pinos, pedido 60, fecha_entrega 2026-11-30. Missing: none. Draft: "Hola, revisamos tu pedido de arroz y la entrega figura para el lunes. ¿Podemos adelantar parte del pedido?"
3) id c-m15-4, kind qty_mismatch, tier rojo, confidence supuesto. Summary: "En el chat se acordaron 20 cajas de detergente con Tienda Rivera y el pedido dice 30." Chat: line 15, Celia, 26/11 10:10, "Con Tienda Rivera quedamos en 20 cajas de detergente en polvo, no 30 como dice el pedido." Sheet: row 4, DET-3K, Detergente en Polvo 3kg, stock 55, Tienda Rivera, pedido 30, fecha_entrega 2026-11-27. Missing: "precio unitario acordado". Draft: "Hola, confirmamos 20 cajas de detergente en polvo según lo acordado. Ajustaremos el pedido y la factura."

Screen /radiografia "Radiografía del día uno": heading "Antes de que preguntes, encontré 3 contradicciones en tus datos". Three cards revealed one by one. Each card: summary; two citation blocks side by side in JetBrains Mono, "Chat · línea 11 · Celia · 26/11 08:05" with the quote, and "Planilla · fila 2" with the columns as a mini table; the conflicting values (40 vs 12) highlighted in teal #5EEAD4. Each missing fact renders as a tag "[FALTA: cantidad que llega el jueves]". A data source label at the top: "Fuente: tus archivos" or, when using sample data, a visible badge "Datos de ejemplo".

Screen /pedidos "Pedidos en riesgo": the question "¿Qué pedidos de hoy están en riesgo y por qué?" as a header, then the same 3 items as a ledger list. Each item shows: tier chip (gris "Solo lectura", azul "Acción reversible", rojo "Requiere aprobación explícita"), confidence footer with one of "Verificado", "Supuesto", "No pude revisar". Expanding an item shows the exact draft text in a quoted box labeled "Esto es exactamente lo que se enviará", and buttons "Aprobar borrador" and "Descartar". For azul, after approve show a toast "Borrador aprobado. Lo copias y lo envías tú." with a "Deshacer" button that restores the item to pending in one click. For rojo, approval needs a confirmation dialog that names who else must agree: "También debe aprobar: Finanzas (nota de crédito)". If the user approves 3 items within 10 seconds, show a calm warning: "Estás aprobando muy rápido. Revisa cada borrador."
```

## P4. Client rules and Home (L4, L5)

```
Screen /reglas "Reglas de clientes", for a new hire asking "¿Cómo atiendo al cliente X?". Client picker with Bodega Sur, Minimarket Los Pinos, Tienda Rivera. Each client shows 2 or 3 rule cards. Each rule: the rule ("Solo recibe antes de las 10 am"), bound-to tag (cliente / producto / ruta), a quote with who said it and when in JetBrains Mono ("Chofer Luis · WhatsApp choferes · 02/10 07:12"), and an age indicator. Rules older than 60 days, or contradicted by a newer chat, show "Reconfirmar" with a moss outline button that opens a drafted re-confirmation message. Mock data: Bodega Sur: "Solo recibe antes de las 10 am", "No acepta reemplazos de marca" (contradicted: a newer chat says it accepted another brand). Minimarket Los Pinos: "Paga contra entrega", "Pide factura con RUC" (old, 75 days). Tienda Rivera: "Pedidos mínimos de 10 cajas".

Screen /inicio "Inicio de operaciones": a team view shown as a section inside "Home de Celia" (Celia is Mycelium's chief-of-staff agent; show a small header "Home de Celia > Operaciones"). Only exceptions, in 3 groups: "Contradicciones de hoy" (the 3 ledger items, compact), "Proveedores atrasados" (2 mock items: "Aceites del Norte: dijo 'llega el jueves', sin guía de despacho", "Limpiamax: entrega parcial sin aviso"), "Reglas por reconfirmar" (the 2 flagged rules). A side panel "Decisiones que solo tú puedes tomar" with 2 items passed to Rosa's morning focus. Each item closes in one tap with "Aprobar", "Asignar" or "Posponer". A note: "Bolete no lee tu Human OS".
```

## P5. Polish pass

```
Polish pass, no new features:
- Check that no copy uses exclamation marks or em dashes; fix any.
- Teal #5EEAD4 appears only on contradiction highlights.
- Every screen has the 3-statement footer and states its data source.
- Make the onboarding to X-ray transition feel like the moment the brain forms: a 1.5 s fade with the source map nodes connecting.
- Responsive down to 1280 px wide; keyboard focus visible on all buttons.
```

## Later (needs Miguel): engine sync
- Connect the Lovable project to GitHub, clone it, copy `engine/src` into `src/engine/`, and replace `src/data/ledger.ts` with a call to `detectContradictions`. Then port `app/functions/classify.ts` to a Lovable/Supabase edge function with `GEMINI_API_KEY` as a Lovable secret that Miguel sets.
