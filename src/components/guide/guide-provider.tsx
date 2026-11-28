"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { useGuideFlag } from "@/components/guide/use-guide-flag";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import { WELCOME_SEEN_KEY } from "@/lib/guide/guide-storage";
import { shouldAutoOpenWelcome } from "@/lib/guide/welcome-visibility";

export interface GuideContextValue {
  isWelcomeOpen: boolean;
  hasProfile: boolean;
  openWelcome: () => void;
  closeWelcome: () => void;
}

const DEFAULT_GUIDE_CONTEXT: GuideContextValue = {
  isWelcomeOpen: false,
  hasProfile: false,
  openWelcome: () => {},
  closeWelcome: () => {},
};

const GuideContext = createContext<GuideContextValue>(DEFAULT_GUIDE_CONTEXT);

export function GuideProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { profile, loading } = useSafeLyticData();
  const hasProfile = Boolean(profile);
  const [welcomeSeen, markWelcomeSeen] = useGuideFlag(WELCOME_SEEN_KEY);
  const [evaluatedPath, setEvaluatedPath] = useState<string | undefined>();
  const [autoOpen, setAutoOpen] = useState(false);
  const [manualOpen, setManualOpen] = useState(false);

  // Re-check only on first load and on route changes. Keying on pathname
  // means data changes alone (sample profile, data wipe) never pop it open.
  if (!loading && evaluatedPath !== pathname) {
    setEvaluatedPath(pathname);
    setAutoOpen(shouldAutoOpenWelcome({ seen: welcomeSeen, hasProfile, pathname }));
  }

  const openWelcome = useCallback(() => setManualOpen(true), []);
  const closeWelcome = useCallback(() => {
    setAutoOpen(false);
    setManualOpen(false);
    markWelcomeSeen();
  }, [markWelcomeSeen]);

  const value = useMemo<GuideContextValue>(
    () => ({
      isWelcomeOpen: autoOpen || manualOpen,
      hasProfile,
      openWelcome,
      closeWelcome,
    }),
    [autoOpen, manualOpen, hasProfile, openWelcome, closeWelcome],
  );

  return <GuideContext.Provider value={value}>{children}</GuideContext.Provider>;
}

export function useGuide(): GuideContextValue {
  return useContext(GuideContext);
}
