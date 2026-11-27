import { openDB, type IDBPDatabase } from "idb";
import type {
  AnalysisSnapshot,
  FeedbackReport,
  Product,
  ProductSubmission,
  RoutineState,
  SavedProductEntry,
  SkinProfile,
  UnknownIngredientStat,
  UserConsentRecord,
} from "@/types/domain";

export const SAFELYTIC_DB_NAME = "safelytic_local_db";
export const SAFELYTIC_DB_VERSION = 2;

export type StoreName =
  | "kv"
  | "analyses"
  | "saved_products"
  | "consents"
  | "feedback_reports"
  | "unknown_stats"
  | "product_submissions"
  | "community_products";

export interface KvRecordMap {
  skin_profile: SkinProfile;
  routine_state: RoutineState;
}

const memoryFallback = new Map<StoreName, Map<string, unknown>>();

function getMemoryStore(store: StoreName): Map<string, unknown> {
  let map = memoryFallback.get(store);
  if (!map) {
    map = new Map<string, unknown>();
    memoryFallback.set(store, map);
  }
  return map;
}

let dbPromise: Promise<IDBPDatabase> | null = null;

function isIndexedDbSupported(): boolean {
  return (
    typeof globalThis !== "undefined" &&
    typeof globalThis.indexedDB !== "undefined" &&
    globalThis.indexedDB !== null
  );
}

async function getDb(): Promise<IDBPDatabase | null> {
  if (!isIndexedDbSupported()) {
    return null;
  }

  if (!dbPromise) {
    dbPromise = openDB(SAFELYTIC_DB_NAME, SAFELYTIC_DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains("kv")) {
          db.createObjectStore("kv");
        }
        if (!db.objectStoreNames.contains("analyses")) {
          db.createObjectStore("analyses", { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains("saved_products")) {
          db.createObjectStore("saved_products", { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains("consents")) {
          db.createObjectStore("consents", { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains("feedback_reports")) {
          db.createObjectStore("feedback_reports", { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains("unknown_stats")) {
          db.createObjectStore("unknown_stats", { keyPath: "normalizedKey" });
        }
        if (!db.objectStoreNames.contains("product_submissions")) {
          db.createObjectStore("product_submissions", { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains("community_products")) {
          db.createObjectStore("community_products", { keyPath: "id" });
        }
      },
    });
  }

  try {
    return await dbPromise;
  } catch {
    return null;
  }
}

export async function idbGetKv<K extends keyof KvRecordMap>(
  key: K,
): Promise<KvRecordMap[K] | null> {
  const db = await getDb();
  if (db) {
    const val = await db.get("kv", key);
    return (val as KvRecordMap[K] | undefined) ?? null;
  }
  return (getMemoryStore("kv").get(key) as KvRecordMap[K] | undefined) ?? null;
}

export async function idbSetKv<K extends keyof KvRecordMap>(
  key: K,
  value: KvRecordMap[K],
): Promise<void> {
  const db = await getDb();
  if (db) {
    await db.put("kv", value, key);
    return;
  }
  getMemoryStore("kv").set(key, value);
}

export async function idbGetAll<T>(store: Exclude<StoreName, "kv">): Promise<T[]> {
  const db = await getDb();
  if (db) {
    return (await db.getAll(store)) as T[];
  }
  return Array.from(getMemoryStore(store).values()) as T[];
}

export async function idbGetById<T>(
  store: Exclude<StoreName, "kv">,
  id: string,
): Promise<T | null> {
  const db = await getDb();
  if (db) {
    const val = await db.get(store, id);
    return (val as T | undefined) ?? null;
  }
  return (getMemoryStore(store).get(id) as T | undefined) ?? null;
}

export async function idbPut<T extends object>(
  store: Exclude<StoreName, "kv">,
  keyField: keyof T,
  record: T,
): Promise<void> {
  const db = await getDb();
  if (db) {
    await db.put(store, record);
    return;
  }
  const key = String(record[keyField]);
  getMemoryStore(store).set(key, record);
}

export async function idbDelete(
  store: Exclude<StoreName, "kv">,
  id: string,
): Promise<void> {
  const db = await getDb();
  if (db) {
    await db.delete(store, id);
    return;
  }
  getMemoryStore(store).delete(id);
}

export async function idbClearAllStores(): Promise<void> {
  memoryFallback.clear();
  const db = await getDb();
  if (db) {
    const stores: StoreName[] = [
      "kv",
      "analyses",
      "saved_products",
      "consents",
      "feedback_reports",
      "unknown_stats",
      "product_submissions",
      "community_products",
    ];
    for (const s of stores) {
      await db.clear(s);
    }
  }
  if (typeof globalThis.localStorage !== "undefined") {
    try {
      globalThis.localStorage.removeItem("safelytic_profile_cache");
    } catch {
      // ignore storage errors
    }
  }
}

export type {
  AnalysisSnapshot,
  FeedbackReport,
  Product,
  ProductSubmission,
  RoutineState,
  SavedProductEntry,
  SkinProfile,
  UnknownIngredientStat,
  UserConsentRecord,
};
