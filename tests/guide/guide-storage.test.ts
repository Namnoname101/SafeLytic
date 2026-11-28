import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  CHECKLIST_HIDDEN_KEY,
  WELCOME_SEEN_KEY,
  clearGuideFlags,
  readGuideFlag,
  subscribeGuideFlags,
  writeGuideFlag,
} from "@/lib/guide/guide-storage";
import { idbClearAllStores } from "@/lib/storage/indexed-db";

function createMemoryStorage(): Storage {
  const entries = new Map<string, string>();
  return {
    get length() {
      return entries.size;
    },
    clear: () => entries.clear(),
    getItem: (key) => entries.get(key) ?? null,
    key: (index) => [...entries.keys()][index] ?? null,
    removeItem: (key) => {
      entries.delete(key);
    },
    setItem: (key, value) => {
      entries.set(key, value);
    },
  };
}

function createBlockedStorage(): Storage {
  const blocked = () => {
    throw new Error("storage blocked");
  };
  return {
    length: 0,
    clear: blocked,
    getItem: blocked,
    key: blocked,
    removeItem: blocked,
    setItem: blocked,
  };
}

describe("guide storage flags", () => {
  let storage: Storage;

  beforeEach(() => {
    storage = createMemoryStorage();
    vi.stubGlobal("localStorage", storage);
    clearGuideFlags();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("reads false before a flag is written", () => {
    expect(readGuideFlag(WELCOME_SEEN_KEY)).toBe(false);
  });

  it('persists a written flag as "1"', () => {
    writeGuideFlag(WELCOME_SEEN_KEY);

    expect(storage.getItem("safelytic_guide_welcome_seen")).toBe("1");
    expect(readGuideFlag(WELCOME_SEEN_KEY)).toBe(true);
  });

  it("reads a flag stored by a previous visit", () => {
    storage.setItem("safelytic_guide_checklist_hidden", "1");

    expect(readGuideFlag(CHECKLIST_HIDDEN_KEY)).toBe(true);
  });

  it("remembers a flag for the session when storage throws", () => {
    vi.stubGlobal("localStorage", createBlockedStorage());

    expect(() => writeGuideFlag(WELCOME_SEEN_KEY)).not.toThrow();
    expect(readGuideFlag(WELCOME_SEEN_KEY)).toBe(true);
  });

  it("clears both flags and notifies subscribers", () => {
    writeGuideFlag(WELCOME_SEEN_KEY);
    writeGuideFlag(CHECKLIST_HIDDEN_KEY);
    const listener = vi.fn();
    const unsubscribe = subscribeGuideFlags(listener);

    clearGuideFlags();
    unsubscribe();

    expect(readGuideFlag(WELCOME_SEEN_KEY)).toBe(false);
    expect(readGuideFlag(CHECKLIST_HIDDEN_KEY)).toBe(false);
    expect(storage.getItem("safelytic_guide_welcome_seen")).toBeNull();
    expect(storage.getItem("safelytic_guide_checklist_hidden")).toBeNull();
    expect(listener).toHaveBeenCalled();
  });
});

describe("deleting all data", () => {
  beforeEach(() => {
    vi.stubGlobal("localStorage", createMemoryStorage());
    clearGuideFlags();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("resets the guide so the person counts as new again", async () => {
    writeGuideFlag(WELCOME_SEEN_KEY);
    writeGuideFlag(CHECKLIST_HIDDEN_KEY);

    await idbClearAllStores();

    expect(readGuideFlag(WELCOME_SEEN_KEY)).toBe(false);
    expect(readGuideFlag(CHECKLIST_HIDDEN_KEY)).toBe(false);
  });
});
