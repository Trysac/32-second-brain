import { LlmHttpError } from "@bolete/engine";
import type { ClassifyRequest, ClassifyResponse, LlmPort } from "@bolete/engine";

/** Browser adapter: only candidate pairs leave the browser, via the classify function. */
export function httpLlm(endpoint = "/classify"): LlmPort {
  return {
    async classify(req: ClassifyRequest): Promise<ClassifyResponse> {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(req),
      });
      if (!res.ok) throw new LlmHttpError(res.status);
      return (await res.json()) as ClassifyResponse;
    },
  };
}
