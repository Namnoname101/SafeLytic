"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  readGuideFlag,
  subscribeGuideFlags,
  writeGuideFlag,
  type GuideFlagKey,
} from "@/lib/guide/guide-storage";

// The server snapshot reports the flag as set, so server and first client
// paint agree (nothing guide-related renders) before storage is read.
const SERVER_SNAPSHOT_IS_SET = () => true;

export function useGuideFlag(key: GuideFlagKey): [isSet: boolean, setFlag: () => void] {
  const isSet = useSyncExternalStore(
    subscribeGuideFlags,
    () => readGuideFlag(key),
    SERVER_SNAPSHOT_IS_SET,
  );
  const setFlag = useCallback(() => writeGuideFlag(key), [key]);
  return [isSet, setFlag];
}
