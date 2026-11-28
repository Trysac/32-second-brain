import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseChatExport, ChatFormatError } from "../src/chat";

const fx = (n: string) => readFileSync(new URL(`./fixtures/${n}`, import.meta.url), "utf8");

describe("parseChatExport (R1, R2)", () => {
  it("parses Android es 24h day-first, skips the encryption line", () => {
    const m = parseChatExport(fx("android-es.txt"));
    expect(m.find((x) => x.text.includes("cifrados"))).toBeUndefined();
    const first = m.find((x) => x.author === "Rosa")!;
    expect(first.ts).toBe("2026-11-26T09:10:00");
    expect(first.lineNo).toBe(3);
    expect(first.kind).toBe("text");
  });

  it("joins continuation lines and keeps the first lineNo", () => {
    const m = parseChatExport(fx("android-es.txt"));
    const c = m.find((x) => x.author === "Celia" && x.text.startsWith("Sí"))!;
    expect(c.text).toBe("Sí, 40 cajas de Aceite Vegetal 900ml\ny también falta confirmar la ruta");
    expect(c.lineNo).toBe(4);
  });

  it("tags media, system and deleted by kind", () => {
    const m = parseChatExport(fx("android-es.txt"));
    expect(m.find((x) => x.text.includes("Multimedia"))!.kind).toBe("media");
    const sys = m.find((x) => x.text.includes("creó el grupo"))!;
    expect(sys.kind).toBe("system");
    expect(sys.author).toBe("");
    expect(m.find((x) => x.text.includes("Eliminaste"))!.kind).toBe("deleted");
    expect(m.find((x) => x.text === "Rosa te añadió")!.kind).toBe("system");
  });

  it("strips the edited marker", () => {
    const m = parseChatExport(fx("android-es.txt"));
    expect(m.find((x) => x.author === "Proveedor Lima")!.text).toBe("llega el jueves");
  });

  it("parses iOS ISO brackets with seconds and attachments", () => {
    const m = parseChatExport(fx("ios-iso.txt"));
    expect(m).toHaveLength(3);
    expect(m[0]!.ts).toBe("2026-11-26T16:20:05");
    expect(m[1]!.kind).toBe("media");
    expect(m[1]!.text).toBe("<attached: 0001-PHOTO.jpg>\nsegunda línea");
  });

  it("parses 12h a. m./p. m. with U+202F and LRM", () => {
    const raw = fx("ios-12h.txt").replace("4:20:05 p", "4:20:05 p").replace("[26", "‎[26");
    const m = parseChatExport(raw);
    expect(m[0]!.ts).toBe("2026-11-26T16:20:05");
    expect(m[1]!.ts).toBe("2026-11-26T00:05:00");
  });

  it("parses Android 12h without seconds", () => {
    const m = parseChatExport("12/08/2026, 4:20 p. m. - Ana: hola\n13/08/2026, 11:59 a. m. - Ana: chau");
    expect(m[0]!.ts).toBe("2026-08-12T16:20:00");
    expect(m[1]!.ts).toBe("2026-08-13T11:59:00");
  });

  it("falls back to month-first when the second field exceeds 12", () => {
    const m = parseChatExport("11/26/2026, 09:10 - Ana: hola");
    expect(m[0]!.ts).toBe("2026-11-26T09:10:00");
  });

  it("handles CRLF", () => {
    const m = parseChatExport("26/11/2026, 09:10 - Ana: hola\r\nmás\r\n");
    expect(m[0]!.text).toBe("hola\nmás");
  });

  it("throws ChatFormatError naming accepted formats when nothing matches", () => {
    expect(() => parseChatExport("hola mundo\notra linea")).toThrow(ChatFormatError);
    try {
      parseChatExport("nada");
    } catch (e) {
      expect((e as Error).message).toMatch(/Android/);
      expect((e as Error).message).toMatch(/iPhone/);
    }
  });
});
