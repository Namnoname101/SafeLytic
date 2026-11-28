export const GUEST_MODE_STORAGE_KEY = "safelytic_guest_mode_v1";
export const PROFILE_HINT_STORAGE_KEY = "safelytic_has_profile_v1";
export const ONBOARDING_FLAGS_EVENT = "safelytic:onboarding-flags-sync";

function dispatchOnboardingSync() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(ONBOARDING_FLAGS_EVENT));
}

export function setGuestModeEnabled(enabled: boolean) {
  if (typeof window === "undefined") return;
  try {
    const current = window.localStorage.getItem(GUEST_MODE_STORAGE_KEY) === "1";
    if (current === enabled) return;
    if (enabled) {
      window.localStorage.setItem(GUEST_MODE_STORAGE_KEY, "1");
    } else {
      window.localStorage.removeItem(GUEST_MODE_STORAGE_KEY);
    }
    dispatchOnboardingSync();
  } catch {
    // Ignore storage errors
  }
}

export function setProfileHintPresent(present: boolean) {
  if (typeof window === "undefined") return;
  try {
    const current = window.localStorage.getItem(PROFILE_HINT_STORAGE_KEY) === "1";
    const guest = window.localStorage.getItem(GUEST_MODE_STORAGE_KEY) === "1";
    if (current === present && (!present || !guest)) return;
    if (present) {
      window.localStorage.setItem(PROFILE_HINT_STORAGE_KEY, "1");
      window.localStorage.removeItem(GUEST_MODE_STORAGE_KEY);
    } else {
      window.localStorage.removeItem(PROFILE_HINT_STORAGE_KEY);
    }
    dispatchOnboardingSync();
  } catch {
    // Ignore storage errors
  }
}

export function clearAllOnboardingFlags() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(GUEST_MODE_STORAGE_KEY);
    window.localStorage.removeItem(PROFILE_HINT_STORAGE_KEY);
    dispatchOnboardingSync();
  } catch {
    // Ignore storage errors
  }
}
