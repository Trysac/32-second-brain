import { describe, expect, it } from "vitest";
import { buildRunRecord, hashPrompt, serializeRunRecord } from "../src/run";

describe("run record (R10)", () => {
  it("hashes bytes as sha-256 hex, stable", async () => {
    expect(await hashPrompt("abc")).toBe("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
    expect(await hashPrompt("abc")).toBe(await hashPrompt("abc"));
  });

  it("builds a live record from usage", () => {
    const r = buildRunRecord({
      promptId: "contradiction-v1",
      promptHash: "h",
      source: "live",
      usage: { model: "gemini-2.5-flash", tokensIn: 100, tokensOut: 20, latencyMs: 640, costUsd: 0.0002 },
      startedAt: "2026-11-27T10:00:00.000Z",
      runId: "r1",
    });
    expect(r).toEqual({
      runId: "r1",
      startedAt: "2026-11-27T10:00:00.000Z",
      promptId: "contradiction-v1",
      promptHash: "h",
      model: "gemini-2.5-flash",
      temperature: 0,
      tokensIn: 100,
      tokensOut: 20,
      costUsd: 0.0002,
      latencyMs: 640,
      source: "live",
    });
  });

  it("builds a sample record with fallbackReason, null cost and zero tokens", () => {
    const r = buildRunRecord({
      promptId: "p",
      promptHash: "h",
      source: "sample",
      fallbackReason: "timeout",
      latencyMs: 20000,
    });
    expect(r.source).toBe("sample");
    expect(r.fallbackReason).toBe("timeout");
    expect(r.costUsd).toBeNull();
    expect(r.tokensIn).toBe(0);
    expect(r.model).toBe("none");
    expect(r.runId).toMatch(/[0-9a-f-]{8,}/);
  });

  it("serializes as one JSON line without newlines", () => {
    const r = buildRunRecord({ promptId: "p", promptHash: "h", source: "live", latencyMs: 1 });
    const line = serializeRunRecord(r);
    expect(line.endsWith("\n")).toBe(true);
    expect(line.trim().includes("\n")).toBe(false);
    expect(JSON.parse(line).runId).toBe(r.runId);
  });
});
