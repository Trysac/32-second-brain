# Submission: project description

Field "Descripción" of the submission form, max 5000 characters. Spanish, no exclamation marks, no em dashes. Character count is checked before pasting.

---

Bolete, el agente de operaciones de Mycelium

El problema
En una distribuidora pequeña de Lima, lo que se promete por WhatsApp y lo que dice la hoja de stock no coinciden, y nadie lo nota hasta que el camión sale incompleto. Rosa, jefa de operaciones de Distribuidora Andina (empresa ficticia: 25 personas, unos 120 pedidos al día), arma su día con grupos de WhatsApp, un Excel de stock y su memoria. Pasa la mañana preguntando "¿salió el pedido de X?", se entera de los retrasos del proveedor cuando el cliente reclama, y cada persona nueva aprende el trabajo interrumpiéndola.

Por qué no está resuelto
Mycelium sincroniza chats en vivo para un usuario técnico, pero su onboarding pide OAuth de administrador o la consola de Claude Code, y una distribuidora pequeña no tiene área de sistemas. Además, WhatsApp no sincroniza grupos por API y cobra por mensaje. Revisamos el código público de Mycelium: nada lee un chat exportado, nada lee la hoja de stock del negocio y nada cruza lo que el chat promete con lo que la hoja dice.

Qué hace Bolete
Bolete parte del archivo que cualquier jefa de operaciones puede sacar hoy: "Exportar chat" de WhatsApp (.txt, o .zip con audios y fotos) y su hoja de stock (.csv, .xlsx, una tabla pegada o un enlace de Google Sheets). Sin instalar nada y sin pedir credenciales.

1. Onboarding con Myko. Tres preguntas: rol, peor problema recurrente y qué chats y archivos mueven su día. Rosa dice que lleva operaciones y solo se abre Bolete; los demás agentes esperan. Bolete dice lo que nunca va a pedir: claves tributarias, acceso al banco, márgenes ni los teléfonos personales del equipo.
2. Radiografía del primer día. Antes de que Rosa pregunte nada, Bolete muestra como máximo 3 contradicciones de sus propios datos. Cada una cita la línea del chat y la fila de la hoja, los soles en riesgo y un nivel de confianza. Si falta un dato, dice que falta; nunca inventa una cifra. Si no lo puede citar, no lo dice.
3. Pedidos en riesgo. Un borrador de mensaje por cada caso, con tres niveles de impacto: gris (solo lectura), azul (reversible, con deshacer en un toque) y rojo (cambia dinero o rutas, pide confirmación explícita y nombra qué área más debe aprobar). Los borradores aprobados se abren en WhatsApp; Bolete nunca envía solo.
4. Reglas de clientes con prueba. Las reglas informales que viven en el chat ("Bodega Sur solo recibe antes de las 10") quedan atadas al cliente, con quién lo dijo y cuándo. Si la regla tiene más de 60 días o un mensaje posterior la contradice, pide volver a confirmarla.
5. Inicio de la mañana. Solo excepciones: contradicciones del día, productos sobrevendidos, entregas vencidas, reglas por confirmar y un resumen diario para mandar por WhatsApp.
6. Exportar a Mycelium. Toda la memoria sale como una bóveda de notas Markdown en el formato de ai-brain-starter (hechos, excepciones, decisiones y fichas de clientes), cada nota con su fuente. Se arma en el navegador. La memoria es de la empresa y se la puede llevar a donde quiera.

Cómo funciona por dentro
El análisis de los archivos y el emparejamiento son deterministas y corren en el navegador; los archivos crudos no salen del equipo. El modelo (Gemini Flash) recibe solo los pares candidatos y responde cuáles se contradicen. Las citas, líneas y filas que ve Rosa salen de los archivos, no del texto del modelo. En una corrida real con los datos de ejemplo, 15 mensajes de 6 personas y 16 filas se volvieron 13 pares candidatos y 3 contradicciones en 5,7 segundos.
Sin modelo, Bolete igual encuentra sobreventa y entregas vencidas con reglas simples. Si la llamada falla, la pantalla lo dice y muestra los datos de ejemplo marcados como tales.
Los prompts son archivos versionados con hash, y cada corrida registra modelo, tokens, latencia y costo. Las pruebas nunca llaman al modelo: usan respuestas grabadas y un conjunto de evaluación por versión de prompt que funciona como control de regresión.
La hoja se lee en formatos reales de Perú: separadores de miles (1.200 y 2.500,50), unidades pegadas al número (40 cajas) y encabezados como Cód., Saldo o F. entrega.

Las tres promesas de Mycelium, en cada pantalla
Cada respuesta cita su fuente. Cada acción espera la aprobación de una persona. La memoria es de la empresa.

Cómo se lanzaría mañana
Bolete no pide integración: una jefa de operaciones exporta un chat y sube su hoja, y en minutos tiene la radiografía. Se instala en el teléfono como una app, y las pantallas que ya abriste siguen funcionando sin conexión. Dentro de Mycelium, Bolete es el primer agente que se abre para el rol de operaciones y alimenta la bóveda que ya usa el resto del producto.

Pruébalo
"Usar datos de ejemplo" y "Ver demo de 1 minuto" recorren todo con datos ficticios, sin subir nada. En la demo pública el modelo está apagado para no exponer la clave: si subes archivos, Bolete lo dice y muestra los datos de ejemplo. La revisión con el modelo se ve en el video.

Todos los datos del proyecto son ficticios.
