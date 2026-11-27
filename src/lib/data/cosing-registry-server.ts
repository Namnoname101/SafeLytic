import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

export interface CosIngRegistryEntry {
  ref: string;
  inciName: string;
  casNo: string;
  ecNo: string;
  functions: string;
  restriction: string;
  description: string;
  cosingUrl: string;
}

type SlimTuple = [
  ref: string,
  inciName: string,
  casNo: string,
  ecNo: string,
  functions: string,
  restriction: string,
  description: string,
];

let cachedEntries: CosIngRegistryEntry[] | null = null;
let cachedNormMap: Map<string, CosIngRegistryEntry> | null = null;

function normalizeCosIngKey(raw: string): string {
  return raw
    .toLowerCase()
    .normalize("NFC")
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/\([^)]*\)/g, " ")
    .replace(/\b\d+(\.\d+)?\s*%/g, " ")
    .replace(/[*•·†‡]/g, " ")
    .replace(/\s+/g, " ")
    .replace(/^[.\-–—:;,\s]+|[.\-–—:;,\s]+$/g, "")
    .trim();
}

function getFullCosIngRegistry(): CosIngRegistryEntry[] {
  if (cachedEntries) return cachedEntries;

  const gzPath = path.join(
    process.cwd(),
    "src/lib/data/cosing-full-registry.json.gz",
  );
  const compressed = fs.readFileSync(gzPath);
  const rawJson = zlib.gunzipSync(compressed).toString("utf8");
  const tuples = JSON.parse(rawJson) as SlimTuple[];

  const map = new Map<string, CosIngRegistryEntry>();
  cachedEntries = tuples.map((t) => {
    const entry: CosIngRegistryEntry = {
      ref: t[0],
      inciName: t[1],
      casNo: t[2],
      ecNo: t[3],
      functions: t[4],
      restriction: t[5],
      description: t[6],
      cosingUrl: `https://ec.europa.eu/growth/tools-databases/cosing/details/${encodeURIComponent(t[0])}`,
    };
    const key = normalizeCosIngKey(entry.inciName);
    if (key && !map.has(key)) {
      map.set(key, entry);
    }
    return entry;
  });
  cachedNormMap = map;

  return cachedEntries;
}

export function lookupExactCosIngByInci(
  rawName: string,
): CosIngRegistryEntry | null {
  getFullCosIngRegistry();
  if (!cachedNormMap) return null;

  const key = normalizeCosIngKey(rawName);
  if (!key) return null;

  const direct = cachedNormMap.get(key);
  if (direct) return direct;

  if (key.includes("/")) {
    for (const part of key.split("/")) {
      const pKey = normalizeCosIngKey(part);
      if (pKey) {
        const hit = cachedNormMap.get(pKey);
        if (hit) return hit;
      }
    }
  }

  return null;
}

export function getCosIngRegistryStats(): { total: number } {
  return { total: getFullCosIngRegistry().length };
}

export function searchFullCosIngRegistry(
  rawQuery: string,
  limit = 24,
): CosIngRegistryEntry[] {
  const q = rawQuery.trim().toLowerCase();
  if (q.length < 2) return [];

  const cappedLimit = Math.min(Math.max(limit, 1), 60);
  const entries = getFullCosIngRegistry();

  const exact: CosIngRegistryEntry[] = [];
  const prefix: CosIngRegistryEntry[] = [];
  const contains: CosIngRegistryEntry[] = [];

  for (const entry of entries) {
    const nameLower = entry.inciName.toLowerCase();
    const casLower = entry.casNo.toLowerCase();
    const refLower = entry.ref.toLowerCase();

    if (nameLower === q || casLower === q || refLower === q) {
      exact.push(entry);
    } else if (nameLower.startsWith(q)) {
      prefix.push(entry);
    } else if (
      nameLower.includes(q) ||
      casLower.includes(q) ||
      entry.functions.toLowerCase().includes(q)
    ) {
      contains.push(entry);
    }

    if (exact.length + prefix.length >= cappedLimit * 2) {
      // Early check only if we already have plenty of exact/prefix matches
      if (exact.length >= cappedLimit) break;
    }
  }

  return [...exact, ...prefix, ...contains].slice(0, cappedLimit);
}
