import { useState } from "react";
import type { Contradiction } from "@bolete/engine";

const TIER_LABEL = { gris: "Gris: solo lectura", azul: "Azul: reversible", rojo: "Rojo: dinero o rutas" } as const;
const CONF_LABEL = { verificado: "Verificado", supuesto: "Supuesto", no_pude_revisar: "No pude revisar" } as const;

export type ItemState = "pendiente" | "aprobado";

interface Props {
  item: Contradiction;
  /** "xray" is read-only; "ledger" shows the draft and the approval controls. */
  mode: "xray" | "ledger";
  state?: ItemState;
  onApprove?: () => void;
  onUndo?: () => void;
}

const fmt = (ts: string) => {
  const [d = "", t = ""] = ts.split("T");
  const [y, m, day] = d.split("-");
  return `${day}/${m}/${y} ${t.slice(0, 5)}`;
};

export function ContradictionCard({ item, mode, state = "pendiente", onApprove, onUndo }: Props) {
  const [confirmed, setConfirmed] = useState(false);
  const approved = state === "aprobado";
  return (
    <article className={`card${mode === "xray" ? " moment" : ""}`} data-tier={item.tier}>
      <div className="row" style={{ marginTop: 0 }}>
        <span className={`tier ${item.tier}`}>{TIER_LABEL[item.tier]}</span>
        <span className="tier">{CONF_LABEL[item.confidence]}</span>
      </div>
      <h3 style={{ marginTop: ".6rem" }}>{item.summaryEs}</h3>
      <blockquote className="quote">
        {item.chat.quote}
        <br />
        <span className="cite">
          {item.chat.author}, {fmt(item.chat.ts)}
        </span>
      </blockquote>
      <p className="cite">
        <span>Chat línea {item.chat.lineNo}</span> · <span>Planilla fila {item.sheet.rowNo}</span>
      </p>
      {item.missing.map((m) => (
        <p key={m} className="falta">
          [FALTA: {m}]
        </p>
      ))}

      {mode === "ledger" && (
        <>
          {item.draftEs && item.tier !== "gris" && (
            <>
              <p style={{ marginBottom: 0 }}>
                <strong>Se enviará este borrador</strong> (tú lo envías, Bolete no manda nada solo):
              </p>
              <p className="draft">{item.draftEs}</p>
            </>
          )}
          {item.tier === "gris" && <p className="cite">Bolete solo lee este caso.</p>}
          {item.tier === "rojo" && !approved && (
            <>
              <p>Necesita también la aprobación de Celia.</p>
              <label style={{ display: "flex", gap: ".5rem", alignItems: "center" }}>
                <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} />
                Entiendo que esto cambia dinero o rutas
              </label>
            </>
          )}
          {item.tier !== "gris" && (
            <div className="row">
              {approved ? (
                <>
                  <span>Aprobado</span>
                  {item.tier === "azul" && (
                    <button className="ghost" onClick={onUndo}>
                      Deshacer
                    </button>
                  )}
                </>
              ) : (
                <button onClick={onApprove} disabled={item.tier === "rojo" && !confirmed}>
                  Aprobar
                </button>
              )}
            </div>
          )}
        </>
      )}
    </article>
  );
}
