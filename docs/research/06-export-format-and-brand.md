# Research 06: WhatsApp export format and Mycelium brand

Checked 2026-11-28. Purpose: feed the parser spec (Check 1) and the Lovable theme (Check 2). Verified = read in a source on this date. UNVERIFIED = not confirmed by a source read here.

## Check 1. WhatsApp "Export chat" .txt format

### Sources read
- whatstk parser source (header format codes, `_clean_text`, system-message rule): https://whatstk.readthedocs.io/en/latest/_modules/whatstk/whatsapp/parser.html
- whatsapp-chat-parser 4.0.2 README (sample lines, attachment syntax): https://unpkg.com/whatsapp-chat-parser@4.0.2/README.md
- WhatsApp help article, Android (Spanish text): https://faq.whatsapp.com/android/chats/how-to-save-your-chat-history
- Secondary guide, iOS bracket format (UNVERIFIED as official): https://dev.to/chattopdf/whatsapp-chat-export-complete-guide-iphone-android-zip-pdf-2026-10lo
- Not useful for .txt: KnugiHK/Whatsapp-Chat-Exporter (database/backup parser). Not reached: official FAQ search (stub), English help article.

### Example lines and regex

| OS / locale | Example line | Regex (Python, `re`) | Status |
|---|---|---|---|
| Android, 24h, day first | `06/03/2017, 00:45 - Sample User: This is a test message` | `^(\d{1,2}/\d{1,2}/\d{2,4}), (\d{1,2}:\d{2}) - ([^:]+): (.*)$` | Verified (unpkg README) |
| Android, 12h | `12/08/2016, 4:20 PM - username: hola` | `^(\d{1,2}/\d{1,2}/\d{2,4}), (\d{1,2}:\d{2})\s?([AaPp]\.?\s?[Mm]\.?) - ([^:]+): (.*)$` | Format verified (whatstk `%P` code); no real sample read |
| Android, es-PE/es-MX 12h "a. m."/"p. m." | `12/08/2026, 4:20 p. m. - Ana: hola` | same as above, the `[AaPp]\.?\s?[Mm]\.?` group covers `p. m.` | UNVERIFIED sample |
| iOS, ISO date, seconds, brackets | `[2026-08-12, 16:20:05] Ana: hola` | `^\[(\d{4}-\d{2}-\d{2}), (\d{1,2}:\d{2}(?::\d{2})?)\] ([^:]+): (.*)$` | UNVERIFIED (dev.to guide only) |
| iOS, 12h with U+202F before AM/PM | `[12/08/2026, 4:20:05 p. m.] Ana: hola` | strip U+200E/U+200F/U+202F first, then `^\[(\d{1,2}/\d{1,2}/\d{2,4}), (\d{1,2}:\d{2}(?::\d{2})?)\s?([AaPp]\.?\s?[Mm]\.?)\] ([^:]+): (.*)$` | UNVERIFIED sample; the U+202F comment is verified (whatstk) |

- Continuation lines (no timestamp, no sender): verified in whatstk docstring. Append to previous message.
- Encryption notice on line 1: skip it. Exact text UNVERIFIED.
- Group events ("X se unió", "X añadió a Y"): UNVERIFIED strings. Verified example: `You created group "Party 🎉"` with no author (unpkg). whatstk treats a sender equal to the chat name as system.
- Media: `<attached: ...>` verified (unpkg). `<Multimedia omitido>`, `audio omitido`, `imagen omitida`, deleted-message text: UNVERIFIED (from brief, not in any source read).
- Export contents: official help (Spanish, verified) offers "Sin archivos" / "Incluir archivos". Zip file names (`_chat.txt` iOS, `Chat de WhatsApp con X.txt` Android): UNVERIFIED from official text.

### Real sample (2026-11-28)

One real Android export in Spanish, "Sin archivos", a 1:1 chat of 177 lines, read by a script that printed only masked shapes. No content from it is kept in this repo.
- Zip holds one file, `Chat de WhatsApp con <Contact>.txt` (verified for Android).
- Header: `d/M/yyyy, HH:mm - <Author>: <text>`. Day-first (day values 13–31 seen), month not zero-padded, 4-digit year, 24h clock, ` - ` separator, no seconds, no brackets.
- 25 continuation lines with no header (multi-line messages).
- Media placeholder: `<Multimedia omitido>` (verified).
- Edited message: the body ends with `<Se editó este mensaje.>` (verified).
- Encryption notice: a header line with no `Author:` part that starts "Los mensajes y las llamadas están cifrados de extremo a extremo" (verified; appears more than once).
- Other system lines have no `Author:` part; one starts with U+200E. U+202F and U+200D appear inside message bodies (emoji, spacing), not in headers.
- Still UNVERIFIED: iOS format, 12h Android, deleted-message text, group events.

## Check 2. Mycelium brand

Sources: https://mycelium-ai.co/press, https://mycelium-ai.co/, https://mycelium-ai.co/about (text only). Not read by rule: CSS token file `/press/brand/color/mycelium-colors.css` (exact values; a download). Values below are page text, not CSS.

### Colors (STATED in press page text)
| Role | Name | Hex |
|---|---|---|
| Background | cream-50 | #FBF9F6 |
| Card surface | cream-100 | #F6F2EB |
| Text | cream-900 | #15140F |
| Dark canvas | cream-950 | #0B0A07 |
| Accent | moss-600 | #556746 |
| Accent light | moss-300 | #A8B59A |
| Signal (retrieval moments only) | bio teal | #5EEAD4 |
| Print/slides alternate | display teal | #15B89A |

Fonts (STATED): Söhne Halbfett / Söhne / Berkeley Mono; fallback Inter Tight / Inter / JetBrains Mono. Licence status UNVERIFIED.
Logo (STATED): mark (central node, five edges) + "Mycelium AI" wordmark; clear space one outer-node width; min 24 px; no recolor, stretch, rotate or effects.
Tone (STATED): "Intelligent, calm, precise." No hype, no exclamation marks, no em dashes.
Agents: "honguitos" not on these pages. Myko = primary agent; 17 mushroom specialists; style "3D pop-figure, cluster-of-mushrooms, cream and moss, occasional teal prop" (STATED). Poses UNVERIFIED.

## Implications for the build

- Parser: Android 24h and 12h (`a. m.`/`p. m.`, U+202F); iOS bracket lines with seconds (UNVERIFIED sample); strip U+200E/U+200F/U+202F; day-first default; append continuation lines; skip encryption line; read `.txt` from a `.zip`.
- Parser: media placeholders are regex lists, not fixed strings, until a real Spanish export is sampled.
- Lovable tokens: `--bg #FBF9F6`, `--surface #F6F2EB`, `--text #15140F`, `--canvas-dark #0B0A07`, `--accent #556746`, `--accent-light #A8B59A`, `--signal #5EEAD4` (contradiction moment only).
- Fonts: Inter Tight / Inter / JetBrains Mono unless Söhne or Berkeley Mono are licensed.
- Copy: no exclamation marks, no em dashes. Agent art: cream and moss mushroom figures; poses from press-kit renders, not invented.
- Blocker: get one real Spanish export from a test phone before freezing the parser spec.
