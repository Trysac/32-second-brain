import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { hashPrompt } from "../src/run";
import { llmResponseSchema } from "../src/schema";

const path = new URL("../../prompts/contradiction-v1.md", import.meta.url);
const PINNED = readFileSync(new URL("./fixtures/contradiction-v1.sha256", import.meta.url), "utf8").trim();

describe("prompts/contradiction-v1.md (T7)", () => {
  const text = readFileSync(path, "utf8");

  it("exists with id and Spanish output rules", () => {
    expect(text).toMatch(/id: contradiction-v1/);
    expect(text).toMatch(/español/i);
    expect(text).toMatch(/\[FALTA:/);
    expect(text).toMatch(/messageId/);
    expect(text).toMatch(/rowNo/);
  });

  it("hash is stable and pinned (bump the id when the prompt changes)", async () => {
    expect(await hashPrompt(readFileSync(path))).toBe(PINNED);
  });

  it("its schema example parses with the response schema", () => {
    const m = /```json\n([\s\S]*?)\n```/.exec(text);
    expect(m).not.toBeNull();
    expect(() => llmResponseSchema.parse(JSON.parse(m![1]!))).not.toThrow();
  });
});
