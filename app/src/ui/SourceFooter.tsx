import type { Contradiction } from "@bolete/engine";

export function SourceFooter({ items }: { items: Contradiction[] }) {
  const verified = items.filter((i) => i.confidence === "verificado").length;
  const assumed = items.filter((i) => i.confidence === "supuesto").length;
  const missing = items.reduce((n, i) => n + i.missing.length + (i.confidence === "no_pude_revisar" ? 1 : 0), 0);
  return (
    <p className="footer">
      <span>Verificado: {verified}</span>
      <span>Supuesto: {assumed}</span>
      <span>No pude revisar: {missing}</span>
    </p>
  );
}
