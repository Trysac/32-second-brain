import type { Contradiction } from "@bolete/engine";
import chat from "../../../seed/andina-chat.txt?raw";
import csv from "../../../seed/andina-stock.csv?raw";
import ledger from "../../../seed/andina-ledger.json";

export const sampleChat = chat;
export const sampleCsv = csv;
export const sampleLedger = ledger as Contradiction[];

export interface ClientRule {
  id: string;
  client: string;
  rule: string;
  quote: string;
  author: string;
  date: string;
  status: "vigente" | "reconfirmar" | "en conflicto";
  note?: string;
}

/** Simulated for the prototype: only the contradiction check is live. */
export const sampleRules: ClientRule[] = [
  { id: "r1", client: "Minimarket Los Pinos", rule: "Solo recibe antes de las 10 de la mañana", quote: "Nosotros recibimos hasta las 10, después ya cerramos la puerta", author: "Celia", date: "2026-05-12", status: "reconfirmar", note: "La regla tiene más de 6 meses" },
  { id: "r2", client: "Tienda Rivera", rule: "No acepta reemplazos de marca", quote: "Si no hay la marca, mejor no me manden nada", author: "Rosa", date: "2026-11-02", status: "vigente" },
  { id: "r3", client: "Bodega Sur", rule: "Paga contra entrega, sin crédito", quote: "Con Bodega Sur siempre contra entrega", author: "Celia", date: "2026-09-20", status: "en conflicto", note: "El chat del 26/11 habla de pagar a fin de mes" },
];

export interface Exception {
  id: string;
  kind: "contradicción" | "proveedor" | "regla";
  title: string;
  detail: string;
  decision: boolean;
}

export const sampleExceptions: Exception[] = [
  { id: "e1", kind: "contradicción", title: "Bodega Sur: 40 cajas prometidas, 12 en stock", detail: "Borrador listo en el libro de contradicciones", decision: true },
  { id: "e2", kind: "proveedor", title: "Proveedor de aceite sin fecha confirmada", detail: "Dijo que llega el jueves, sin cantidad", decision: false },
  { id: "e3", kind: "regla", title: "Reconfirmar la regla de Minimarket Los Pinos", detail: "La regla de recepción tiene más de 6 meses", decision: false },
  { id: "e4", kind: "contradicción", title: "Tienda Rivera: 20 cajas acordadas, el pedido dice 30", detail: "Cambia dinero, necesita a Celia", decision: true },
];
