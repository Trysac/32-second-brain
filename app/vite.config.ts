/// <reference types="vitest/config" />
import { appendFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { defineConfig } from "vite";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react";

/** Dev only: serves POST /classify with the same handler the Pages Function uses. */
function classifyDevProxy(): Plugin {
  const runsFile = resolve(__dirname, "../runs/runs.jsonl");
  return {
    name: "bolete-classify-dev",
    configureServer(server) {
      server.middlewares.use("/classify", async (req, res) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.end();
          return;
        }
        const chunks: Buffer[] = [];
        for await (const c of req) chunks.push(c as Buffer);
        const mod = (await server.ssrLoadModule("/functions/classify.ts")) as {
          handleClassify: typeof import("./functions/classify").handleClassify;
          promptText: string;
        };
        const out = await mod.handleClassify(
          new Request("http://localhost/classify", { method: "POST", body: Buffer.concat(chunks) }),
          {
            env: { GEMINI_API_KEY: process.env.GEMINI_API_KEY, GEMINI_MODEL: process.env.GEMINI_MODEL },
            prompt: mod.promptText,
            fetchImpl: fetch,
            record: (line) => {
              mkdirSync(dirname(runsFile), { recursive: true });
              appendFileSync(runsFile, line);
            },
          },
        );
        res.statusCode = out.status;
        res.setHeader("content-type", "application/json");
        res.end(await out.text());
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), classifyDevProxy()],
  server: { port: 5173 },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test-setup.ts"],
    include: ["src/**/*.test.{ts,tsx}", "test/**/*.test.{ts,tsx}"],
  },
});
