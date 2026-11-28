import { useState } from "react";
import {
  ChatFormatError,
  SheetFormatError,
  buildRunRecord,
  detectContradictions,
  findCandidates,
  parseChatExport,
  parseSheetCsv,
} from "@bolete/engine";
import type { LedgerResult, LlmPort } from "@bolete/engine";
import { sampleLedger } from "./data/sample";
import { httpLlm } from "./llm";
import { PROMPT_ID, promptHash } from "./prompt";
import { Home } from "./screens/Home";
import { Ledger } from "./screens/Ledger";
import { Onboarding } from "./screens/Onboarding";
import { Rules } from "./screens/Rules";
import { Xray } from "./screens/Xray";
import "./theme.css";

type Stage = "onboarding" | "xray" | "work";
type Tab = "ledger" | "rules" | "home";

const TABS: { id: Tab; label: string }[] = [
  { id: "ledger", label: "Contradicciones" },
  { id: "rules", label: "Reglas de clientes" },
  { id: "home", label: "Inicio de excepciones" },
];

const readText = (f: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(new Error("No pude leer el archivo"));
    r.readAsText(f);
  });

export function App({ llm = httpLlm() }: { llm?: LlmPort }) {
  const [stage, setStage] = useState<Stage>("onboarding");
  const [tab, setTab] = useState<Tab>("ledger");
  const [result, setResult] = useState<LedgerResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const useSample = () => {
    setError(null);
    setResult({
      source: "sample",
      items: sampleLedger,
      shown: Math.min(3, sampleLedger.length),
      run: buildRunRecord({ promptId: PROMPT_ID, promptHash: "sample", source: "sample" }),
    });
    setStage("xray");
  };

  const analyze = async (chatFile: File, sheetFile: File) => {
    setError(null);
    setBusy(true);
    try {
      const msgs = parseChatExport(await readText(chatFile));
      const rows = parseSheetCsv(await readText(sheetFile));
      const pairs = findCandidates(msgs, rows);
      const r = await detectContradictions(pairs, msgs, rows, llm, { items: sampleLedger }, {
        promptId: PROMPT_ID,
        promptHash: await promptHash(),
      });
      setResult(r);
      setStage("xray");
    } catch (e) {
      if (e instanceof ChatFormatError || e instanceof SheetFormatError) setError(e.message);
      else setError("No pude leer los archivos. Revisa que sean el chat en .txt y la planilla en .csv.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="shell">
      <header className="topbar">
        <span className="brand">Bolete</span>
        {result?.source === "sample" && <span className="badge sample">Datos de ejemplo</span>}
        <div className="rules">
          <span>Cada respuesta cita su fuente</span>
          <span>Las acciones esperan tu aprobación</span>
          <span>La memoria es de la empresa</span>
        </div>
      </header>

      {result?.fallbackReason && (
        <p role="status" className="notice">
          No pude consultar al servicio de análisis, así que te muestro datos de ejemplo. Tus archivos siguen en tu navegador.
        </p>
      )}

      {stage === "onboarding" && <Onboarding error={error} busy={busy} onSample={useSample} onAnalyze={analyze} />}
      {stage === "xray" && result && <Xray result={result} onContinue={() => setStage("work")} />}
      {stage === "work" && result && (
        <>
          <div className="tabs" role="tablist">
            {TABS.map((t) => (
              <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}>
                {t.label}
              </button>
            ))}
          </div>
          {tab === "ledger" && <Ledger result={result} />}
          {tab === "rules" && <Rules />}
          {tab === "home" && <Home />}
        </>
      )}
    </div>
  );
}
