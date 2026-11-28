import { openDB, type IDBPDatabase } from "idb";
import { clearGuideFlags } from "@/lib/guide/guide-storage";
import type {
  AnalysisSnapshot,
  FeedbackReport,
  Product,
  ProductReactionLog,
  ProductSubmission,
  RoutineState,
  SavedProductEntry,
  SkinProfile,
  UnknownIngredientStat,
  UserConsentRecord,
} from "@/types/domain";

export const SAFELYTIC_DB_NAME = "safelytic_local_db";
// Keep v2 schema compatible with already-open tabs while storing reaction_logs inside kv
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
  reaction_logs: ProductReactionLog[];
}

const memoryFallback = new Map<StoreName, Map<string, unknown>>();
const DB_OPEN_TIMEOUT_MS = 1500;

function getMemoryStore(store: StoreName): Map<string, unknown> {
  let map = memoryFallback.get(store);
  if (!map) {
    map = new Map<string, unknown>();
    memoryFallback.set(store, map);
  }
  return map;
}

let dbPromise: Promise<IDBPDatabase | null> | null = null;

function isIndexedDbSupported(): boolean {
  return (
    typeof globalThis !== "undefined" &&
    typeof globalThis.indexedDB !== "undefined" &&
    globalThis.indexedDB !== null
  );
}

function ensureObjectStores(db: IDBPDatabase): void {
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
}

async function openSafeDb(): Promise<IDBPDatabase | null> {
  const tryOpen = (version?: number) =>
    openDB(SAFELYTIC_DB_NAME, version, {
      upgrade(db) {
        ensureObjectStores(db);
      },
      blocking(_currentVersion, _blockedVersion, event) {
        const target = event.target as IDBDatabase | null;
        target?.close();
        dbPromise = null;
      },
      terminated() {
        dbPromise = null;
      },
    });

  try {
    return await tryOpen(SAFELYTIC_DB_VERSION);
  } catch (err) {
    if (err instanceof Error && err.name === "VersionError") {
      return await tryOpen(undefined);
    }
    throw err;
  }
}

async function getDb(): Promise<IDBPDatabase | null> {
  if (!isIndexedDbSupported()) {
    return null;
  }

  if (!dbPromise) {
    let settled = false;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    const openPromise = openSafeDb()
      .then((db) => {
        settled = true;
        if (timerId !== undefined) clearTimeout(timerId);
        return db;
      })
      .catch(() => {
        settled = true;
        if (timerId !== undefined) clearTimeout(timerId);
        dbPromise = null;
        return null;
      });

    const timeoutPromise = new Promise<null>((resolve) => {
      timerId = setTimeout(() => {
        if (!settled) {
          dbPromise = null;
          resolve(null);
        }
      }, DB_OPEN_TIMEOUT_MS);
    });

    dbPromise = Promise.race<IDBPDatabase | null>([
      openPromise,
      timeoutPromise,
    ]);
  }

  try {
    return await dbPromise;
  } catch {
    dbPromise = null;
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
      if (db.objectStoreNames.contains(s)) {
        await db.clear(s);
      }
    }
    if (db.objectStoreNames.contains("reaction_logs")) {
      await db.clear("reaction_logs");
    }
  }
  if (typeof globalThis.localStorage !== "undefined") {
    try {
      globalThis.localStorage.removeItem("safelytic_profile_cache");
    } catch {
      // ignore storage errors
    }
  }
  clearGuideFlags();
}

export type {
  AnalysisSnapshot,
  FeedbackReport,
  Product,
  ProductReactionLog,
  ProductSubmission,
  RoutineState,
  SavedProductEntry,
  SkinProfile,
  UnknownIngredientStat,
  UserConsentRecord,
};
