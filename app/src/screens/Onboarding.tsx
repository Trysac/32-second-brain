import { useState } from "react";

interface Props {
  error: string | null;
  busy: boolean;
  onSample: () => void;
  onAnalyze: (chat: File, sheet: File) => void;
}

const NEVER = [
  "credenciales de impuestos",
  "acceso al banco",
  "márgenes de ganancia",
  "los teléfonos personales de tu equipo",
];

const SOURCES = [
  { k: "Pedidos", v: "Planilla del día · dueña: Rosa" },
  { k: "Stock", v: "Archivo de stock · dueña: Rosa" },
  { k: "Proveedores", v: "Chat de proveedores · dueña: Celia" },
  { k: "Reglas informales", v: "Chats de clientes · dueña: Celia" },
];

export function Onboarding({ error, busy, onSample, onAnalyze }: Props) {
  const [chat, setChat] = useState<File | null>(null);
  const [sheet, setSheet] = useState<File | null>(null);
  return (
    <>
      <section className="panel">
        <h1>Hola, soy Myko. Empecemos por lo que ya tienes.</h1>
        <p>Tres preguntas y subes tus archivos. Hoy solo se abre Bolete, el agente de operaciones.</p>
        <label htmlFor="q1">¿Cuál es tu rol?</label>
        <input id="q1" type="text" placeholder="Operaciones en una distribuidora" />
        <label htmlFor="q2">¿Cuál es el problema que más se repite?</label>
        <input id="q2" type="text" placeholder="Me entero de un retraso cuando el cliente reclama" />
        <label htmlFor="q3">¿Qué chats y archivos mueven tu día?</label>
        <input id="q3" type="text" placeholder="Grupo de clientes, planilla de pedidos, stock" />
      </section>

      <section className="panel">
        <h2>Sube tus archivos</h2>
        <p>Los archivos se leen en tu navegador. Al servicio de análisis solo viajan los pares de chat y planilla que podrían contradecirse.</p>
        <div className="grid2">
          <div>
            <label htmlFor="chat">Chat de WhatsApp (.txt)</label>
            <input id="chat" type="file" accept=".txt,text/plain" onChange={(e) => setChat(e.target.files?.[0] ?? null)} />
          </div>
          <div>
            <label htmlFor="sheet">Planilla de stock (.csv)</label>
            <input id="sheet" type="file" accept=".csv,text/csv" onChange={(e) => setSheet(e.target.files?.[0] ?? null)} />
          </div>
        </div>
        {error && (
          <p role="alert" className="alert">
            {error}
          </p>
        )}
        <div className="row">
          <button disabled={busy || !chat || !sheet} onClick={() => chat && sheet && onAnalyze(chat, sheet)}>
            Analizar mis archivos
          </button>
          <button className="ghost" disabled={busy} onClick={onSample}>
            Usar datos de ejemplo
          </button>
        </div>
      </section>

      <div className="grid2">
        <section className="panel">
          <h2>Bolete nunca te pide</h2>
          <ul className="never">
            {NEVER.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </section>
        <section className="panel">
          <h2>Mapa de fuentes</h2>
          <ul className="map">
            {SOURCES.map((s) => (
              <li key={s.k}>
                <b>{s.k}</b>
                {s.v}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
