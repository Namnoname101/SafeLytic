"use client";

import { useSyncExternalStore } from "react";
import {
  GUEST_MODE_STORAGE_KEY,
  ONBOARDING_FLAGS_EVENT,
  PROFILE_HINT_STORAGE_KEY,
} from "./onboarding-flags-core";

export {
  clearAllOnboardingFlags,
  GUEST_MODE_STORAGE_KEY,
  ONBOARDING_FLAGS_EVENT,
  PROFILE_HINT_STORAGE_KEY,
  setGuestModeEnabled,
  setProfileHintPresent,
} from "./onboarding-flags-core";

function subscribeOnboardingFlags(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener(ONBOARDING_FLAGS_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(ONBOARDING_FLAGS_EVENT, handler);
  };
}

function readLocalFlag(key: string): string {
  if (typeof window === "undefined") return "0";
  try {
    return window.localStorage.getItem(key) === "1" ? "1" : "0";
  } catch {
    return "0";
  }
}

function getServerFalseFlag(): string {
  return "0";
}

export function useGuestModeFlag(): boolean {
  const val = useSyncExternalStore(
    subscribeOnboardingFlags,
    () => readLocalFlag(GUEST_MODE_STORAGE_KEY),
    getServerFalseFlag,
  );
  return val === "1";
}

export function useProfileHintFlag(): boolean {
  const val = useSyncExternalStore(
    subscribeOnboardingFlags,
    () => readLocalFlag(PROFILE_HINT_STORAGE_KEY),
    getServerFalseFlag,
  );
  return val === "1";
}
