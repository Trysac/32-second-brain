import { describe, expect, it } from "vitest";
import { parseSheetCsv, SheetFormatError } from "../src/sheet";

describe("parseSheetCsv (R3, R4)", () => {
  it("maps Spanish headers, comma separated, rowNo is the sheet row", () => {
    const rows = parseSheetCsv(
      "SKU,Producto,Stock,Cliente,Pedido,Fecha_Entrega\nACE-900,Aceite Vegetal 900ml,12,Bodega Sur,40,2026-11-26\nARR-1K,Arroz 1kg,300,,,\n",
    );
    expect(rows).toHaveLength(2);
    expect(rows[0]).toMatchObject({
      rowNo: 2,
      sku: "ACE-900",
      product: "Aceite Vegetal 900ml",
      stock: 12,
      client: "Bodega Sur",
      ordered: 40,
      promisedDate: "2026-11-26",
    });
    expect(rows[1]!.rowNo).toBe(3);
    expect(rows[1]!.client).toBeUndefined();
    expect(rows[0]!.raw["Producto"]).toBe("Aceite Vegetal 900ml");
  });

  it("accepts English and accented headers, semicolons, case-insensitive", () => {
    const rows = parseSheetCsv("Código;PRODUCT;Existencias;cantidad\nA1;Jabón;5,5;3\n");
    expect(rows[0]).toMatchObject({ sku: "A1", product: "Jabón", stock: 5.5, ordered: 3 });
  });

  it("handles quoted fields with delimiters, quotes and newlines", () => {
    const rows = parseSheetCsv('sku,product,stock\nX1,"Caja, grande ""XL""",7\nX2,"línea1\nlínea2",1\nX3,Otro,2\n');
    expect(rows[0]!.product).toBe('Caja, grande "XL"');
    expect(rows[1]!.product).toBe("línea1\nlínea2");
    expect(rows[2]!.rowNo).toBe(4);
  });

  it("skips blank lines but keeps spreadsheet row numbers", () => {
    const rows = parseSheetCsv("sku,product,stock\n\nA,B,1\n");
    expect(rows[0]!.rowNo).toBe(3);
  });

  it("works with sku only or product only", () => {
    expect(parseSheetCsv("sku,stock\nA,1")[0]!.product).toBe("");
    expect(parseSheetCsv("producto,stock\nAceite,1")[0]!.sku).toBe("");
  });

  it("throws SheetFormatError listing missing columns", () => {
    try {
      parseSheetCsv("nombre,precio\nA,1");
      expect.unreachable();
    } catch (e) {
      expect(e).toBeInstanceOf(SheetFormatError);
      expect((e as SheetFormatError).missing).toEqual(["sku o producto", "stock"]);
    }
    try {
      parseSheetCsv("sku,producto\nA,B");
      expect.unreachable();
    } catch (e) {
      expect((e as SheetFormatError).missing).toEqual(["stock"]);
    }
  });
});
