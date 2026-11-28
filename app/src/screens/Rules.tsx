import { useState } from "react";
import { sampleRules } from "../data/sample";

export function Rules() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  return (
    <>
      <h2>¿Cómo atiendo a este cliente?</h2>
      <p>Cada regla dice quién la dijo y cuándo. Si es vieja o un chat la contradice, Bolete pide reconfirmarla.</p>
      <ul className="plain">
        {sampleRules.map((r) => (
          <li key={r.id}>
            <h3>{r.client}</h3>
            <p style={{ margin: 0 }}>{r.rule}</p>
            <blockquote className="quote">
              {r.quote}
              <br />
              <span className="cite">
                {r.author}, {r.date}
              </span>
            </blockquote>
            {r.note && !done[r.id] && <p className="cite">{r.note}</p>}
            {r.status === "vigente" || done[r.id] ? (
              <span className="tier azul">{done[r.id] ? "Reconfirmada hoy" : "Vigente"}</span>
            ) : (
              <button className="ghost" onClick={() => setDone((p) => ({ ...p, [r.id]: true }))}>
                Reconfirmar
              </button>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
