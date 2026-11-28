import { buildRunRecord, hashPrompt, serializeRunRecord } from "@bolete/engine";
import type { ClassifyRequest, Usage } from "@bolete/engine";

export interface ClassifyDeps {
  env: { GEMINI_API_KEY?: string | undefined; GEMINI_MODEL?: string | undefined };
  /** Text of prompts/contradiction-v1.md as deployed. */
  prompt: string;
  fetchImpl: typeof fetch;
  /** Receives one JSON line per handled call. Never contains chat text or keys. */
  record: (line: string) => void | Promise<void>;
  timeoutMs?: number;
}

const DEFAULT_MODEL = "gemini-3.8-flash";
const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

function isRequest(x: unknown): x is ClassifyRequest {
  const r = x as ClassifyRequest | null;
  return (
    !!r &&
    typeof r.promptId === "string" &&
    typeof r.promptHash === "string" &&
    Array.isArray(r.pairs) &&
    r.pairs.every((p) => typeof p?.messageId === "string" && typeof p?.rowNo === "number")
  );
}

export async function handleClassify(request: Request, d: ClassifyDeps): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(400, { error: "Cuerpo inválido" });
  }
  if (!isRequest(body)) return json(400, { error: "Cuerpo inválido" });

  const apiKey = d.env.GEMINI_API_KEY;
  if (!apiKey) return json(500, { error: "Falta la configuración del servicio" });

  const deployedHash = await hashPrompt(d.prompt);
  if (body.promptHash !== deployedHash) return json(409, { error: "La versión del prompt no coincide" });

  const model = d.env.GEMINI_MODEL || DEFAULT_MODEL;
  const startedAt = new Date().toISOString();
  const t0 = Date.now();
  const log = (fields: { usage?: Usage; fallbackReason?: string }) =>
    d.record(
      serializeRunRecord(
        buildRunRecord({
          promptId: body.promptId,
          promptHash: body.promptHash,
          source: fields.fallbackReason ? "sample" : "live",
          startedAt,
          latencyMs: Date.now() - t0,
          ...fields,
        }),
      ),
    );

  let upstream: Response;
  try {
    upstream = await d.fetchImpl(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: d.prompt }] },
          contents: [{ role: "user", parts: [{ text: JSON.stringify({ pairs: body.pairs }) }] }],
          generationConfig: {
            temperature: 0,
            responseMimeType: "application/json",
            thinkingConfig: { thinkingLevel: "low" },
          },
        }),
        signal: AbortSignal.timeout(d.timeoutMs ?? 20_000),
      },
    );
  } catch {
    await log({ fallbackReason: "timeout" });
    return json(504, { error: "El servicio tardó demasiado" });
  }

  if (!upstream.ok) {
    await log({ fallbackReason: `http_${upstream.status}` });
    return json(upstream.status, { error: "El servicio no pudo responder" });
  }

  let data: any;
  try {
    data = await upstream.json();
  } catch {
    data = null;
  }
  const text: unknown = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (typeof text !== "string") {
    await log({ fallbackReason: "malformed_upstream" });
    return json(502, { error: "Respuesta inesperada del servicio" });
  }
  const usage: Usage = {
    model,
    tokensIn: Number(data?.usageMetadata?.promptTokenCount ?? 0),
    tokensOut: Number(data?.usageMetadata?.candidatesTokenCount ?? 0),
    latencyMs: Date.now() - t0,
  };
  await log({ usage });
  return json(200, { text, usage });
}

/** Cloudflare Pages Functions entry. The prompt text is bundled as text; the key comes only from env. */
import promptText from "../../prompts/contradiction-v1.md?raw";
export { promptText };

export const onRequestPost = ({ request, env }: { request: Request; env: ClassifyDeps["env"] }) =>
  handleClassify(request, {
    env,
    prompt: promptText as string,
    fetchImpl: fetch,
    record: (line) => console.log(line.trim()),
  });
