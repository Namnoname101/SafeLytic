import type { SkinProfile, SyncStatus } from "@/types/domain";

/**
 * Generates a time-ordered UUIDv7 string (RFC 9562) for client-generated records,
 * enabling conflict-free sorting and Guest-to-Cloud synchronization.
 */
export function generateUuidV7(nowMs: number = Date.now()): string {
  const timeHex = Math.floor(nowMs).toString(16).padStart(12, "0").slice(-12);
  const randBytes = new Uint8Array(10);
  if (typeof globalThis.crypto !== "undefined" && globalThis.crypto.getRandomValues) {
    globalThis.crypto.getRandomValues(randBytes);
  } else {
    for (let i = 0; i < randBytes.length; i++) {
      randBytes[i] = Math.floor(Math.random() * 256);
    }
  }

  const randA = (((randBytes[0] & 0x0f) << 8) | randBytes[1])
    .toString(16)
    .padStart(3, "0");
  const variantByte = ((randBytes[2] & 0x3f) | 0x80)
    .toString(16)
    .padStart(2, "0");
  const randB1 = randBytes[3].toString(16).padStart(2, "0");
  const randB2 = Array.from(randBytes.slice(4))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  return `${timeHex.slice(0, 8)}-${timeHex.slice(8, 12)}-7${randA}-${variantByte}${randB1}-${randB2}`;
}

export function computeProfileSnapshotHash(profile: SkinProfile | null): string {
  if (!profile) return "profile-guest-empty";
  const canonical = JSON.stringify({
    skinType: profile.skinType,
    sensitivityLevel: profile.sensitivityLevel,
    concerns: [...profile.concerns].sort(),
    allergies: [...profile.allergies]
      .map((a) => `${a.ingredientName.toLowerCase()}:${a.matchedIngredientId ?? ""}:${a.certainty}`)
      .sort(),
    watchlist: [...profile.watchlistIngredientIds].sort(),
  });

  let hash = 2166136261;
  for (let i = 0; i < canonical.length; i++) {
    hash ^= canonical.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `prof-${(hash >>> 0).toString(16).padStart(8, "0")}`;
}

export interface SyncableRecord {
  id: string;
  updatedAt?: string;
  createdAt?: string;
  syncStatus: SyncStatus;
}

/**
 * Lossless merge between local Guest records and Cloud account records using UUIDv7 & updatedAt.
 */
export function mergeSyncRecords<T extends SyncableRecord>(
  localRecords: T[],
  cloudRecords: T[],
): T[] {
  const merged = new Map<string, T>();

  for (const cloud of cloudRecords) {
    merged.set(cloud.id, { ...cloud, syncStatus: "synced" });
  }

  for (const local of localRecords) {
    const existing = merged.get(local.id);
    if (!existing) {
      merged.set(local.id, {
        ...local,
        syncStatus: local.syncStatus === "synced" ? "synced" : "pending_push",
      });
      continue;
    }

    const localTime = Date.parse(local.updatedAt ?? local.createdAt ?? "1970-01-01");
    const cloudTime = Date.parse(existing.updatedAt ?? existing.createdAt ?? "1970-01-01");
    if (localTime > cloudTime) {
      merged.set(local.id, { ...local, syncStatus: "pending_push" });
    }
  }

  return Array.from(merged.values());
}
