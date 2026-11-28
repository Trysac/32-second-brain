import { useState } from "react";
import type { LedgerResult } from "@bolete/engine";
import { ContradictionCard } from "../ui/ContradictionCard";
import type { ItemState } from "../ui/ContradictionCard";
import { SourceFooter } from "../ui/SourceFooter";

export function Ledger({ result }: { result: LedgerResult }) {
  const [states, setStates] = useState<Record<string, ItemState>>({});
  const shown = result.items.slice(0, result.shown);
  const set = (id: string, s: ItemState) => setStates((p) => ({ ...p, [id]: s }));
  return (
    <>
      <h2>¿Qué pedidos de hoy están en riesgo y por qué?</h2>
      <p>Solo aparecen los pedidos cuyas fuentes no coinciden. Nada se envía sin tu aprobación.</p>
      {shown.length === 0 ? (
        <p className="notice">{result.emptyMessageEs}</p>
      ) : (
        <div className="cards">
          {shown.map((i) => (
            <ContradictionCard
              key={i.id}
              item={i}
              mode="ledger"
              state={states[i.id] ?? "pendiente"}
              onApprove={() => set(i.id, "aprobado")}
              onUndo={() => set(i.id, "pendiente")}
            />
          ))}
        </div>
      )}
      <SourceFooter items={shown} />
    </>
  );
}
