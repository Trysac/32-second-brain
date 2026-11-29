# Pitch: script and shot list

About 3 minutes (scope §6). Spanish voice-over, no exclamation marks, no em dashes. Screen recording of the published app, https://bolete-operations-agent.lovable.app, at 1280 × 720. All data is fictional.

Voice-over: Sol AI text-to-speech with a LATAM voice (sponsor tool), generated from Miguel's buildsol.ai session. If Sol is not available, Miguel reads it.

What is live and what is simulated (say it, scope §6): the contradiction check on the uploaded files is live (Gemini Flash). Drafts, approvals, rules, the morning home and the history run on the files and the sample data in the browser; nothing is sent.

Take 1 was recorded while the key was on the published app. Since 2026-11-29 the public app does not call the model (key removed); a new take with the live check must run locally (`npm run dev`).

| # | Time | Screen | Voice-over |
|---|---|---|---|
| 1 | 0:00–0:20 | /onboarding, step 1, still | Rosa es jefa de operaciones en Distribuidora Andina, una distribuidora de ficción en Lima. Veinticinco personas, unos ciento veinte pedidos al día. Su operación vive en grupos de WhatsApp y en un Excel de stock. Lo que se promete en el chat y lo que dice la planilla no coinciden, y nadie lo nota hasta que el camión sale incompleto. |
| 2 | 0:20–0:45 | Step 1: Myko's 3 questions, "Usar respuestas de ejemplo" | Rosa entra a Mycelium. Myko, la guía, le hace tres preguntas: qué hace, cuál es su peor problema y qué chats y archivos mueven su día. Ella lleva operaciones, así que solo se abre Bolete. Los demás agentes esperan. |
| 3 | 0:45–1:05 | Step 2: upload `andina-chat.txt` and `andina-stock.csv`; step 3 source map; step 4 "Leí 15 mensajes de 6 personas" | No hay integración ni claves. Rosa exporta el chat de WhatsApp y sube su planilla. Bolete le dice lo que nunca le va a pedir y dibuja dónde vive cada dato. Leyó quince mensajes de seis personas y dieciséis filas, en su navegador. |
| 4 | 1:05–1:40 | /radiografia, card 1 | Antes de que pregunte nada, la radiografía del día uno: tres contradicciones y setecientos treinta y nueve soles en riesgo. La primera: en la línea once del chat, Celia confirma cuarenta cajas de aceite para Bodega Sur. En la fila dos de la planilla hay doce. Bolete cita las dos fuentes. Si no lo puede citar, no lo dice. |
| 5 | 1:40–2:05 | "Cómo lo revisé" open | Cómo lo revisó: solo salieron de su equipo trece pares de mensaje y fila. Un modelo, Gemini Flash, dijo cuáles chocan. Las citas no las escribe el modelo; salen del archivo. Tardó unos seis segundos y costó menos de un centavo de dólar. |
| 6 | 2:05–2:30 | /pedidos: "Ver borrador", approve, undo | Cada hallazgo trae un borrador. Rosa lo aprueba o lo descarta, y puede deshacerlo. Lo que cambia dinero o rutas pide confirmación y nombra quién más debe aprobar. Bolete nunca envía nada solo. |
| 7 | 2:30–2:45 | /reglas, then /inicio | Las reglas que viven en el chat, como "Bodega Sur solo recibe antes de las diez", quedan con quién lo dijo y cuándo. Cada mañana, Rosa ve solo excepciones. |
| 8 | 2:45–3:00 | /radiografia, "Exportar a Mycelium"; end card with the demo URL | Y la memoria es de la empresa: se exporta como notas de Mycelium, cada una con su fuente. Mañana se lanza así: una distribuidora exporta un chat, sube su planilla y en minutos tiene su radiografía. Bolete, el agente de operaciones de Mycelium. |

End card text: Bolete, el agente de operaciones de Mycelium · bolete-operations-agent.lovable.app · Datos de ficción.

## Takes

- Take 1 (2026-11-29, silent, 150 s): `media/pitch-take1-silent.mp4`, not committed. Recorded with Playwright on the published URL, with a live upload (gemini-3.8-flash, 5.8 s, 2333+386 tokens, about US$ 0.003, no fallback). Scene starts: 1 at 0:02, 2 at 0:21, 3 at 0:38, 4 at 0:55, 5 at 1:18, 6 at 1:41, 7 at 2:01, 8 at 2:17. The voice-over is cut to these starts.
- Take 1 voiced (2026-11-29, 160.5 s): `media/pitch-take1-voiced.mp4`, not committed. Voice-over from Sol Studio (Miguel's session): voice Perú · Femenina · Adulta, WAV 24 kHz mono, extra instruction "Narra con calma, claridad y seguridad, como un video de producto." Text is the table above, scene by scene, verbatim. Clips in `media/vo/scene-1.wav` to `scene-8.wav`: 21.48, 16.24, 16.84, 21.60, 17.60, 14.52, 11.56, 17.52 s. Each clip starts 0.3 s into its scene; scenes 1, 2, 3 and 8 hold their last frame until the clip ends plus 0.8 s. Check: silencedetect finds speech at 2.3, 24.9, 42.2, 60.2, 83.2, 106.2, 126.2 and 142.2 s, the planned starts; frames at 61, 107 and 159 s show the X-ray, orders and export screens. Built with ffmpeg (H.264 CRF 20, AAC 160k).
