import { readFileSync } from "node:fs";

type Cassette =
  | { kind: "http"; status: number; body: unknown }
  | { kind: "throw"; name: string };

export interface FakeFetch {
  fetchImpl: typeof fetch;
  calls: { url: string; headers: Record<string, string>; body: string }[];
}

export function cassetteFetch(name: string): FakeFetch {
  const c = JSON.parse(
    readFileSync(new URL(`./cassettes/${name}.json`, import.meta.url), "utf8"),
  ) as Cassette;
  const calls: FakeFetch["calls"] = [];
  const fetchImpl = (async (url: string | URL | Request, init?: RequestInit) => {
    calls.push({
      url: String(url),
      headers: (init?.headers ?? {}) as Record<string, string>,
      body: String(init?.body ?? ""),
    });
    if (c.kind === "throw") {
      const e = new Error(c.name);
      e.name = c.name;
      throw e;
    }
    return new Response(JSON.stringify(c.body), { status: c.status });
  }) as typeof fetch;
  return { fetchImpl, calls };
}
