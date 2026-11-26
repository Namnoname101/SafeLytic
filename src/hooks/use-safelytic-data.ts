"use client";

import { useCallback, useEffect, useState } from "react";
import {
  SafeLyticRepository,
  subscribeRepository,
} from "@/lib/storage/repository";
import type {
  AnalysisSnapshot,
  FeedbackReport,
  RoutineState,
  SavedProductEntry,
  SkinProfile,
  UnknownIngredientStat,
} from "@/types/domain";

export function useSafeLyticData() {
  const [profile, setProfile] = useState<SkinProfile | null>(null);
  const [analyses, setAnalyses] = useState<AnalysisSnapshot[]>([]);
  const [savedProducts, setSavedProducts] = useState<SavedProductEntry[]>([]);
  const [routine, setRoutine] = useState<RoutineState | null>(null);
  const [feedbackReports, setFeedbackReports] = useState<FeedbackReport[]>([]);
  const [unknownStats, setUnknownStats] = useState<UnknownIngredientStat[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const [prof, an, saved, rt, fb, unk] = await Promise.all([
        SafeLyticRepository.getSkinProfile(),
        SafeLyticRepository.getAnalyses(),
        SafeLyticRepository.getSavedProducts(),
        SafeLyticRepository.getRoutine(),
        SafeLyticRepository.getFeedbackReports(),
        SafeLyticRepository.getUnknownIngredientStats(),
      ]);
      setProfile(prof);
      setAnalyses(an);
      setSavedProducts(saved);
      setRoutine(rt);
      setFeedbackReports(fb);
      setUnknownStats(unk);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
    const unsub = subscribeRepository(() => {
      void refresh();
    });
    return unsub;
  }, [refresh]);

  return {
    profile,
    analyses,
    savedProducts,
    routine,
    feedbackReports,
    unknownStats,
    loading,
    refresh,
  };
}
