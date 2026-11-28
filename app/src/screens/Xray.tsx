import type { LedgerResult } from "@bolete/engine";
import { ContradictionCard } from "../ui/ContradictionCard";
import { SourceFooter } from "../ui/SourceFooter";

export function Xray({ result, onContinue }: { result: LedgerResult; onContinue: () => void }) {
  const shown = result.items.slice(0, result.shown);
  return (
    <>
      <section className="panel">
        <h1>Radiografía del primer día</h1>
        <p>Antes de que preguntes nada, esto no cuadra entre tu chat y tu planilla. Cada caso cita la línea del chat y la fila de la planilla.</p>
      </section>
      {shown.length === 0 ? (
        <p className="notice">{result.emptyMessageEs}</p>
      ) : (
        <div className="cards">
          {shown.map((i) => (
            <ContradictionCard key={i.id} item={i} mode="xray" />
          ))}
        </div>
      )}
      <SourceFooter items={shown} />
      <div className="row">
        <button onClick={onContinue}>Ver el libro de contradicciones</button>
      </div>
    </>
  );
}
