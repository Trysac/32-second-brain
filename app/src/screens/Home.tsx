import { useState } from "react";
import { sampleExceptions } from "../data/sample";

export function Home() {
  const [items, setItems] = useState(sampleExceptions);
  const [closed, setClosed] = useState<Record<string, string>>({});
  const drop = (id: string, how: string) => {
    setClosed((p) => ({ ...p, [id]: how }));
    if (how === "pospuesto") setItems((p) => p.filter((i) => i.id !== id));
  };
  return (
    <>
      <h2>Inicio de operaciones: solo excepciones</h2>
      <p>Una vista del equipo dentro del Inicio de Celia. No lee tu información personal. Las decisiones que solo tú puedes tomar van arriba.</p>
      <ul className="plain">
        {[...items].sort((a, b) => Number(b.decision) - Number(a.decision)).map((i) => (
          <li key={i.id}>
            <div className="row" style={{ marginTop: 0 }}>
              <span className="tier">{i.kind}</span>
              {i.decision && <span className="tier rojo">Decisión tuya</span>}
            </div>
            <h3 style={{ marginTop: ".5rem" }}>{i.title}</h3>
            <p className="cite">{i.detail}</p>
            {closed[i.id] && closed[i.id] !== "pospuesto" ? (
              <span>{closed[i.id] === "aprobado" ? "Aprobado" : "Asignado"}</span>
            ) : (
              <div className="row">
                {i.decision && <button onClick={() => drop(i.id, "aprobado")}>Aprobar borrador</button>}
                <button className="ghost" onClick={() => drop(i.id, "asignado")}>
                  Asignar
                </button>
                <button className="ghost" onClick={() => drop(i.id, "pospuesto")}>
                  Posponer
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
      <p className="cite">Fuente: ejemplo simulado. Solo la revisión de contradicciones usa tus archivos.</p>
    </>
  );
}
