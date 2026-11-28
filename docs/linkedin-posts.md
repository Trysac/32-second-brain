# LinkedIn posts: Construye en Público (#Hackathon30X)

For Miguel's LinkedIn writer. Claude drafts; the writer edits and publishes. Supersedes the drafts in `docs/build-in-public.md` (written before v2 to v6 existed).

## Rules for every post (hackathon brief §4)

- Tag 30X (its real LinkedIn page) and Makers (@makers_fellowship). Hashtag #Hackathon30X.
- Send each post link to the hackathon WhatsApp group before Tue 1 Dec. A post not sent there does not count.
- Judged on: consistency over the weekend, content that helps others understand the build, format, and conversation. So: one post per day plus a recap, each ending in a question, each with a visual.
- Screenshots and video only with the fictional seed (Distribuidora Andina, Rosa, Bodega Sur). Never a real chat, real names, API keys, the Lovable editor, promo codes or private repo links.
- `[demo]` and `[video]` stay empty until the app is published (Miguel's go-ahead). The repos are private until Miguel says otherwise.
- Plain Spanish, no exclamation marks. Short lines; LinkedIn cuts after about 3 lines, so the hook goes first.

## Facts the writer can use (verified 2026-11-28)

- Problem: in a small distributor, what is promised on WhatsApp and what the stock sheet says do not match. Nobody sees it until the truck leaves short.
- Bolete reads the exported WhatsApp chat (.txt or .zip with audios and photos) and the stock sheet (.csv, .xlsx or a Google Sheets link) in the browser.
- It sends only the candidate pairs to the model, never the raw files. Live run on the fictional seed: 15 messages from 6 people and 16 sheet rows became 13 candidate pairs and 3 contradictions, in 5.7 seconds, with Gemini Flash.
- At most 3 contradictions up front, each citing the chat line and the sheet row. If it cannot cite it, it does not say it.
- Every reply is a draft. Nothing is sent without a person approving it; high-impact items ask for a second sign-off.
- Without the model it still finds overselling (more ordered than in stock, with soles at risk) and overdue deliveries, with plain rules.
- Takeaways: corrected sheet (.csv), calendar reminders (.ics), report, daily summary for WhatsApp, and since v6 "Exportar a Mycelium": the whole memory as a vault of Markdown notes (rules, contradictions, decisions, client cards), each note with its source. The company keeps its memory and can take it anywhere.
- Installable on the phone; the sample demo works offline. A 1-minute guided demo walks the screens.
- Quality: tests never call the model; an evaluation set with recorded answers measures precision and recall per prompt version.

## 1. Friday recap (publish first, Saturday)

> El viernes arrancó #Hackathon30X con 30X y @makers_fellowship. Elegí el reto de Mycelium: un segundo cerebro para empresas.
>
> El problema que elegí es pequeño y caro: en una distribuidora, lo que se promete por WhatsApp y lo que dice la planilla de stock no coinciden. Nadie lo nota hasta que el camión sale incompleto.
>
> La idea se llama Bolete. Subes el chat exportado y la planilla, y te muestra como máximo 3 contradicciones. Cada una cita la línea del chat y la fila de la planilla.
>
> La regla que me puse antes de escribir código: si no puede citar la fuente, no lo dice.
>
> ¿Cómo cruzan hoy en su empresa lo que se dice en el chat con lo que hay en stock?

Visual: one image, the chat line and the sheet row side by side (fictional data), joined by a line.

## 2. Saturday: how it works inside (the "help others understand" post)

> Día 2 de #Hackathon30X (30X, @makers_fellowship). Cómo funciona Bolete por dentro, en 4 pasos:
>
> 1. Lee el chat de WhatsApp y la planilla en tu navegador. Los archivos no salen de tu equipo.
> 2. Cruza cliente y producto para armar solo los pares que pueden chocar. En la prueba: 15 mensajes y 16 filas se volvieron 13 pares.
> 3. Un modelo (Gemini Flash) clasifica esos pares. Las citas no las escribe el modelo; salen del archivo leído.
> 4. Te muestra como mucho 3 contradicciones, con un borrador de respuesta que tú apruebas o descartas.
>
> Tardó 5,7 segundos con los datos de prueba.
>
> Lo que aprendí: limitar a 3 obliga a priorizar. Una lista de 40 alertas no la lee nadie.
>
> ¿Qué contradicción les cuesta plata cada semana?

Visual: carousel of 4 slides, one per step, or a 20 second screen recording: upload, "Leí 15 mensajes de 6 personas", the X-ray with three cited items.

## 3. Saturday night: the memory belongs to the company

> Una decisión de diseño en #Hackathon30X (30X, @makers_fellowship): la memoria de tu operación es tuya, no de la herramienta.
>
> Bolete guarda lo que aprende: reglas informales de clientes ("Bodega Sur solo recibe antes de las 10"), contradicciones, decisiones aprobadas. Hoy le agregué "Exportar a Mycelium": te descargas todo como notas Markdown, cada una con su fuente y su fecha.
>
> Una regla que nadie reconfirma en 60 días queda marcada para revisar. Lo que se dijo en un chat hace dos meses no es una verdad eterna.
>
> Ninguna acción sale sin aprobación humana. El agente propone; la persona decide.
>
> ¿Cuántas reglas de sus clientes viven solo en la cabeza de alguien?

Visual: screenshot of the exported folder (Meta/Facts, Meta/Exceptions, CRM) next to one note showing its quote and source.

## 4. Sunday: delivered

> Entregado. Bolete en #Hackathon30X (30X, @makers_fellowship), reto Mycelium.
>
> En un minuto: Rosa, jefa de operaciones de una distribuidora de ficción, sube el chat y la planilla. Bolete le muestra que Bodega Sur tiene confirmadas 40 cajas de aceite que no están en stock. Cita la línea del chat, la fila de la planilla y le deja listo el mensaje para el cliente. Ella lo aprueba.
>
> Lo que hay detrás:
> - Cada afirmación cita su fuente.
> - Ninguna acción sale sin aprobación.
> - Se instala en el celular y la demo funciona sin internet.
> - La memoria se exporta y es de la empresa.
>
> Demo: [demo] · Video: [video]
>
> Gracias a quienes comentaron los posts anteriores. ¿Qué le agregarían?

Visual: the pitch video.

## 5. Monday or Tuesday: lessons (keeps the streak to 1 Dec)

> Lo que me dejó #Hackathon30X (30X, @makers_fellowship), en 3 lecciones:
>
> 1. Citar la fuente cambia la conversación. Nadie discute "chat línea 11, fila 2".
> 2. Menos es más: 3 hallazgos con plata en riesgo valen más que un tablero lleno.
> 3. El modelo no tiene que hacer todo. Las reglas simples encuentran sobreventa y entregas vencidas; el modelo solo clasifica lo ambiguo.
>
> Lo próximo para Bolete: [one line from Miguel].
>
> ¿Cuál de las tres les sirve para su propio proyecto?

Visual: a single text card with the 3 lessons, or a photo of the work setup without screens showing private data.
