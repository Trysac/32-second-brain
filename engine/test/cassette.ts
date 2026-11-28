import { readFileSync } from "node:fs";
import { LlmHttpError } from "../src/detect";
import type { ClassifyRequest, LlmPort } from "../src/types";

type Cassette =
  | { kind: "response"; response: Awaited<ReturnType<LlmPort["classify"]>> }
  | { kind: "error"; status: number }
  | { kind: "hang" };

export function cassetteLlm(name: string): LlmPort & { calls: ClassifyRequest[] } {
  const c = JSON.parse(
    readFileSync(new URL(`./cassettes/${name}.json`, import.meta.url), "utf8"),
  ) as Cassette;
  const calls: ClassifyRequest[] = [];
  return {
    calls,
    async classify(req) {
      calls.push(req);
      if (c.kind === "hang") return new Promise(() => {});
      if (c.kind === "error") throw new LlmHttpError(c.status);
      return c.response;
    },
  };
}
