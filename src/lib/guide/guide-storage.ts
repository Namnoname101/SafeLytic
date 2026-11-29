export const CHECKLIST_HIDDEN_KEY = "safelytic_guide_checklist_hidden";

export const WELCOME_SEEN_KEY = "safelytic_guide_welcome_seen";

export type GuideFlagKey = typeof WELCOME_SEEN_KEY | typeof CHECKLIST_HIDDEN_KEY;

const ALL_GUIDE_FLAGS: readonly GuideFlagKey[] = [WELCOME_SEEN_KEY, CHECKLIST_HIDDEN_KEY];
const FLAG_SET_VALUE = "1";

// Session fallback so a flag still sticks when localStorage is blocked.
const flagsSetThisSession = new Set<GuideFlagKey>();
const listeners = new Set<() => void>();

function notifyListeners(): void {
  for (const listener of listeners) {
    listener();
  }
}

function readStoredValue(key: GuideFlagKey): string | null {
  try {
    return globalThis.localStorage?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

function tryStorage(action: (storage: Storage) => void): void {
  try {
    if (globalThis.localStorage) {
      action(globalThis.localStorage);
    }
  } catch {
    // Storage can be blocked (private mode, quota); the session set still applies.
  }
}

export function readGuideFlag(key: GuideFlagKey): boolean {
  return flagsSetThisSession.has(key) || readStoredValue(key) === FLAG_SET_VALUE;
}

export function writeGuideFlag(key: GuideFlagKey): void {
  flagsSetThisSession.add(key);
  tryStorage((storage) => storage.setItem(key, FLAG_SET_VALUE));
  notifyListeners();
}

export function clearGuideFlags(): void {
  flagsSetThisSession.clear();
  tryStorage((storage) => {
    for (const key of ALL_GUIDE_FLAGS) {
      storage.removeItem(key);
    }
  });
  notifyListeners();
}

export function subscribeGuideFlags(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
