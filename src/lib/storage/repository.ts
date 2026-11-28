import { sanitizeRawInciInput } from "@/lib/ai/sanitizers";
import { SAMPLE_PERSONAS } from "@/lib/data/personas";
import { resolveProductImageUrl } from "@/lib/data/products";
import {
  computeFormulaHash,
  normalizeInciKey,
  parseAndResolveInciList,
} from "@/lib/rules/inci-normalizer";
import {
  idbClearAllStores,
  idbDelete,
  idbGetAll,
  idbGetById,
  idbGetKv,
  idbPut,
  idbSetKv,
} from "@/lib/storage/indexed-db";
import {
  clearAllOnboardingFlags,
  setProfileHintPresent,
} from "@/lib/storage/onboarding-flags-core";
import { generateUuidV7 } from "@/lib/storage/sync-engine";
import {
  CURRENT_POLICY_VERSION,
  type AnalysisSnapshot,
  type ExportedUserDataBundle,
  type FeedbackReport,
  type Product,
  type ProductReactionLog,
  type ProductSubmission,
  type ReactionStatus,
  type RoutineState,
  type RoutineStep,
  type SavedProductEntry,
  type SkinProfile,
  type UnknownIngredientStat,
  type UserConsentRecord,
} from "@/types/domain";

type ChangeListener = () => void;
const listeners = new Set<ChangeListener>();

export function subscribeRepository(listener: ChangeListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function notifyListeners(): void {
  for (const listener of listeners) {
    listener();
  }
}

function createEmptyRoutine(): RoutineState {
  return {
    id: generateUuidV7(),
    morning: [],
    evening: [],
    updatedAt: new Date().toISOString(),
    syncStatus: "local_only",
  };
}

function createSampleRoutine(): RoutineState {
  const now = new Date().toISOString();
  return {
    id: generateUuidV7(),
    morning: [
      {
        id: "step-am-cleanser-default",
        period: "morning",
        stepOrder: 1,
        category: "cleanser",
        productId: "prod-simple-refreshing-wash",
        applicationType: "rinse_off",
        frequency: "daily",
        daysOfWeek: [0, 1, 2, 3, 4, 5, 6],
        completedDates: [],
      },
      {
        id: "step-am-serum-default",
        period: "morning",
        stepOrder: 2,
        category: "serum",
        productId: "prod-melano-cc-vitamin-c-essence",
        applicationType: "leave_on",
        frequency: "daily",
        daysOfWeek: [0, 1, 2, 3, 4, 5, 6],
        completedDates: [],
      },
      {
        id: "step-am-sunscreen-default",
        period: "morning",
        stepOrder: 3,
        category: "sunscreen",
        productId: "prod-skin1004-hyalu-cica-water-fit-sun-serum",
        applicationType: "leave_on",
        frequency: "daily",
        daysOfWeek: [0, 1, 2, 3, 4, 5, 6],
        completedDates: [],
      },
    ],
    evening: [
      {
        id: "step-pm-cleanser-default",
        period: "evening",
        stepOrder: 1,
        category: "cleanser",
        productId: "prod-cerave-foaming-cleanser",
        applicationType: "rinse_off",
        frequency: "daily",
        daysOfWeek: [0, 1, 2, 3, 4, 5, 6],
        completedDates: [],
      },
      {
        id: "step-pm-treatment-default",
        period: "evening",
        stepOrder: 2,
        category: "treatment",
        productId: "prod-obagi-retinol-05",
        applicationType: "leave_on",
        frequency: "weekly_2_3",
        daysOfWeek: [1, 3, 5],
        completedDates: [],
      },
      {
        id: "step-pm-moisturizer-default",
        period: "evening",
        stepOrder: 3,
        category: "moisturizer",
        productId: "prod-lrp-cicaplast-baume-b5-plus",
        applicationType: "leave_on",
        frequency: "daily",
        daysOfWeek: [0, 1, 2, 3, 4, 5, 6],
        completedDates: [],
      },
    ],
    updatedAt: now,
    syncStatus: "local_only",
  };
}

export const SafeLyticRepository = {
  async getSkinProfile(): Promise<SkinProfile | null> {
    const profile = await idbGetKv("skin_profile");
    setProfileHintPresent(Boolean(profile));
    return profile;
  },

  async saveSkinProfile(profile: SkinProfile): Promise<SkinProfile> {
    const now = new Date().toISOString();
    const updated: SkinProfile = {
      ...profile,
      id: profile.id || generateUuidV7(),
      updatedAt: now,
      syncStatus: "pending_push",
    };
    await idbSetKv("skin_profile", updated);
    await this.recordConsent(true, true);
    setProfileHintPresent(true);
    notifyListeners();
    return updated;
  },

  async applyPersona(personaId: string): Promise<SkinProfile | null> {
    const found = SAMPLE_PERSONAS.find((p) => p.id === personaId);
    if (!found) return null;
    const now = new Date().toISOString();
    const nextProfile: SkinProfile = {
      ...found.profile,
      updatedAt: now,
      consentAcceptedAt: now,
      syncStatus: "pending_push",
    };
    await idbSetKv("skin_profile", nextProfile);
    await this.recordConsent(true, true);
    setProfileHintPresent(true);
    notifyListeners();
    return nextProfile;
  },

  async toggleWatchlistIngredient(ingredientId: string): Promise<SkinProfile> {
    let profile = await this.getSkinProfile();
    if (!profile) {
      profile = {
        ...SAMPLE_PERSONAS[0].profile,
        id: generateUuidV7(),
        updatedAt: new Date().toISOString(),
      };
    }

    const exists = profile.watchlistIngredientIds.includes(ingredientId);
    const nextWatchlist = exists
      ? profile.watchlistIngredientIds.filter((id) => id !== ingredientId)
      : [...profile.watchlistIngredientIds, ingredientId];

    return this.saveSkinProfile({
      ...profile,
      watchlistIngredientIds: nextWatchlist,
    });
  },

  async recordConsent(
    decree13Accepted: boolean,
    imageProcessingAccepted: boolean,
  ): Promise<UserConsentRecord> {
    const record: UserConsentRecord = {
      id: generateUuidV7(),
      policyVersion: CURRENT_POLICY_VERSION,
      decree13Accepted,
      imageProcessingAccepted,
      acceptedAt: new Date().toISOString(),
      syncStatus: "pending_push",
    };
    await idbPut("consents", "id", record);
    return record;
  },

  async getConsents(): Promise<UserConsentRecord[]> {
    return idbGetAll<UserConsentRecord>("consents");
  },

  async saveAnalysis(snapshot: AnalysisSnapshot): Promise<AnalysisSnapshot> {
    await idbPut("analyses", "id", snapshot);
    if (snapshot.missingData.length > 0) {
      await this.recordUnknownIngredients(snapshot.missingData);
    }
    notifyListeners();
    return snapshot;
  },

  async getAnalyses(): Promise<AnalysisSnapshot[]> {
    const all = await idbGetAll<AnalysisSnapshot>("analyses");
    return all.sort(
      (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
    );
  },

  async getAnalysisById(id: string): Promise<AnalysisSnapshot | null> {
    return idbGetById<AnalysisSnapshot>("analyses", id);
  },

  async getSavedProducts(): Promise<SavedProductEntry[]> {
    const all = await idbGetAll<SavedProductEntry>("saved_products");
    return all.sort(
      (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
    );
  },

  async toggleSavedProduct(productId: string): Promise<boolean> {
    const all = await this.getSavedProducts();
    const existing = all.find((item) => item.productId === productId);
    if (existing) {
      await idbDelete("saved_products", existing.id);
      notifyListeners();
      return false;
    }

    const entry: SavedProductEntry = {
      id: generateUuidV7(),
      productId,
      createdAt: new Date().toISOString(),
      syncStatus: "pending_push",
    };
    await idbPut("saved_products", "id", entry);
    notifyListeners();
    return true;
  },

  async getRoutine(): Promise<RoutineState> {
    const existing = await idbGetKv("routine_state");
    if (existing) return existing;
    return createEmptyRoutine();
  },

  async applySampleRoutine(): Promise<RoutineState> {
    const sample = createSampleRoutine();
    await idbSetKv("routine_state", sample);
    notifyListeners();
    return sample;
  },

  async saveRoutine(routine: RoutineState): Promise<RoutineState> {
    const updated: RoutineState = {
      ...routine,
      updatedAt: new Date().toISOString(),
      syncStatus: "pending_push",
    };
    await idbSetKv("routine_state", updated);
    notifyListeners();
    return updated;
  },

  async addRoutineStep(
    stepInput: Omit<RoutineStep, "id" | "stepOrder" | "completedDates">,
  ): Promise<RoutineState> {
    const routine = await this.getRoutine();
    const list =
      stepInput.period === "morning" ? [...routine.morning] : [...routine.evening];
    const nextStep: RoutineStep = {
      ...stepInput,
      id: generateUuidV7(),
      stepOrder: list.length + 1,
      completedDates: [],
    };
    list.push(nextStep);

    return this.saveRoutine({
      ...routine,
      morning: stepInput.period === "morning" ? list : routine.morning,
      evening: stepInput.period === "evening" ? list : routine.evening,
    });
  },

  async removeRoutineStep(stepId: string): Promise<RoutineState> {
    const routine = await this.getRoutine();
    const morning = routine.morning
      .filter((s) => s.id !== stepId)
      .map((s, idx) => ({ ...s, stepOrder: idx + 1 }));
    const evening = routine.evening
      .filter((s) => s.id !== stepId)
      .map((s, idx) => ({ ...s, stepOrder: idx + 1 }));

    return this.saveRoutine({
      ...routine,
      morning,
      evening,
    });
  },

  async toggleRoutineStepCompletion(
    stepId: string,
    dateIso: string = new Date().toISOString().slice(0, 10),
  ): Promise<RoutineState> {
    const routine = await this.getRoutine();
    const toggleInList = (steps: RoutineStep[]) =>
      steps.map((s) => {
        if (s.id !== stepId) return s;
        const done = s.completedDates.includes(dateIso);
        return {
          ...s,
          completedDates: done
            ? s.completedDates.filter((d) => d !== dateIso)
            : [...s.completedDates, dateIso],
        };
      });

    return this.saveRoutine({
      ...routine,
      morning: toggleInList(routine.morning),
      evening: toggleInList(routine.evening),
    });
  },

  async submitFeedbackReport(
    input: Omit<
      FeedbackReport,
      "id" | "status" | "createdAt" | "updatedAt" | "syncStatus"
    >,
  ): Promise<FeedbackReport> {
    const now = new Date().toISOString();
    const report: FeedbackReport = {
      ...input,
      id: generateUuidV7(),
      status: "pending",
      createdAt: now,
      updatedAt: now,
      syncStatus: "pending_push",
    };
    await idbPut("feedback_reports", "id", report);
    notifyListeners();
    return report;
  },

  async getFeedbackReports(): Promise<FeedbackReport[]> {
    const all = await idbGetAll<FeedbackReport>("feedback_reports");
    return all.sort(
      (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
    );
  },

  async updateFeedbackStatus(
    id: string,
    status: FeedbackReport["status"],
  ): Promise<FeedbackReport | null> {
    const existing = await idbGetById<FeedbackReport>("feedback_reports", id);
    if (!existing) return null;
    const updated: FeedbackReport = {
      ...existing,
      status,
      updatedAt: new Date().toISOString(),
      syncStatus: "pending_push",
    };
    await idbPut("feedback_reports", "id", updated);
    notifyListeners();
    return updated;
  },

  async recordUnknownIngredients(rawNames: string[]): Promise<void> {
    const now = new Date().toISOString();
    for (const rawName of rawNames) {
      const normalizedKey = normalizeInciKey(rawName);
      if (!normalizedKey) continue;
      const existing = await idbGetById<UnknownIngredientStat>(
        "unknown_stats",
        normalizedKey,
      );
      const next: UnknownIngredientStat = existing
        ? {
            ...existing,
            count: existing.count + 1,
            lastSeenAt: now,
          }
        : {
            rawName,
            normalizedKey,
            count: 1,
            lastSeenAt: now,
          };
      await idbPut("unknown_stats", "normalizedKey", next);
    }
  },

  async getUnknownIngredientStats(): Promise<UnknownIngredientStat[]> {
    const all = await idbGetAll<UnknownIngredientStat>("unknown_stats");
    return all.sort((a, b) => b.count - a.count);
  },

  async submitProductContribution(
    input: Omit<
      ProductSubmission,
      | "id"
      | "status"
      | "approvedProductId"
      | "reviewerNote"
      | "createdAt"
      | "updatedAt"
      | "syncStatus"
    >,
  ): Promise<ProductSubmission> {
    const now = new Date().toISOString();
    const sanitized = sanitizeRawInciInput(input.rawInciText);
    const submission: ProductSubmission = {
      ...input,
      barcode: input.barcode.trim(),
      productName: input.productName.trim(),
      brand: input.brand.trim() || "Đóng góp cộng đồng",
      rawInciText: sanitized.sanitizedText,
      id: generateUuidV7(),
      status: "pending",
      createdAt: now,
      updatedAt: now,
      syncStatus: "pending_push",
    };
    await idbPut("product_submissions", "id", submission);
    notifyListeners();
    return submission;
  },

  async getProductSubmissions(): Promise<ProductSubmission[]> {
    const all = await idbGetAll<ProductSubmission>("product_submissions");
    return all.sort(
      (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
    );
  },

  async reviewProductSubmission(
    id: string,
    status: "approved" | "rejected",
    reviewerNote?: string,
  ): Promise<{ submission: ProductSubmission; product?: Product } | null> {
    const existing = await idbGetById<ProductSubmission>(
      "product_submissions",
      id,
    );
    if (!existing) return null;

    const now = new Date().toISOString();
    let promotedProduct: Product | undefined;

    if (status === "approved") {
      const parsed = parseAndResolveInciList(existing.rawInciText);
      const slugBase = `${existing.brand}-${existing.productName}`
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
      const productId =
        existing.approvedProductId ??
        `prod-community-${existing.barcode || existing.id.slice(-8)}`;

      promotedProduct = {
        id: productId,
        slug: `${slugBase || "community"}-${existing.id.slice(-6)}`,
        name: existing.productName,
        brand: existing.brand,
        category: existing.category,
        applicationType: existing.applicationType,
        barcode:
          existing.barcode ||
          `COMMUNITY-${existing.id.slice(-8).toUpperCase()}`,
        formulaVersion: "2026.1",
        formulaHash: computeFormulaHash(existing.rawInciText),
        formulaUpdatedAt: now.slice(0, 10),
        dataSource: existing.attribution,
        imageUrl: resolveProductImageUrl({
          id: productId,
          barcode: existing.barcode,
          brand: existing.brand,
          name: existing.productName,
          imageUrl: existing.imageUrl,
        }),
        originTag:
          existing.sourceType === "open_beauty_facts"
            ? "open_beauty_facts"
            : "community",
        rawInciText: existing.rawInciText,
        ingredients: parsed.items,
      };
      await idbPut("community_products", "id", promotedProduct);
    }

    const updated: ProductSubmission = {
      ...existing,
      status,
      reviewerNote: reviewerNote?.trim() || existing.reviewerNote,
      approvedProductId: promotedProduct?.id ?? existing.approvedProductId,
      updatedAt: now,
      syncStatus: "pending_push",
    };

    await idbPut("product_submissions", "id", updated);
    notifyListeners();
    return { submission: updated, product: promotedProduct };
  },

  async getCommunityProducts(): Promise<Product[]> {
    const all = await idbGetAll<Product>("community_products");
    return all
      .map((prod) => ({
        ...prod,
        imageUrl: resolveProductImageUrl(prod),
      }))
      .sort((a, b) => b.formulaUpdatedAt.localeCompare(a.formulaUpdatedAt));
  },

  async importCommunityProducts(products: Product[]): Promise<number> {
    let added = 0;
    for (const prod of products) {
      const normalized: Product = {
        ...prod,
        imageUrl: resolveProductImageUrl(prod),
        originTag: prod.originTag ?? "curated",
      };
      await idbPut("community_products", "id", normalized);
      added++;
    }
    if (added > 0) {
      notifyListeners();
    }
    return added;
  },

  async getReactionLogs(): Promise<ProductReactionLog[]> {
    const list = (await idbGetKv("reaction_logs")) ?? [];
    return [...list].sort(
      (a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt),
    );
  },

  async saveReactionLog(input: {
    productId?: string;
    productName: string;
    brand?: string;
    status: ReactionStatus;
    dayCount: number;
    note?: string;
  }): Promise<ProductReactionLog> {
    const now = new Date().toISOString();
    const record: ProductReactionLog = {
      id: generateUuidV7(),
      productId: input.productId,
      productName: input.productName.trim(),
      brand: input.brand?.trim() || undefined,
      status: input.status,
      dayCount: Math.max(1, Math.min(365, Math.round(input.dayCount))),
      note: (input.note ?? "").trim(),
      createdAt: now,
      updatedAt: now,
      syncStatus: "pending_push",
    };
    const existing = (await idbGetKv("reaction_logs")) ?? [];
    await idbSetKv("reaction_logs", [record, ...existing]);
    notifyListeners();
    return record;
  },

  async deleteReactionLog(id: string): Promise<void> {
    const existing = (await idbGetKv("reaction_logs")) ?? [];
    await idbSetKv(
      "reaction_logs",
      existing.filter((item) => item.id !== id),
    );
    notifyListeners();
  },

  async exportAllUserData(): Promise<ExportedUserDataBundle> {
    const [
      skinProfile,
      consents,
      analyses,
      savedProducts,
      routine,
      feedbackReports,
      unknownStats,
      productSubmissions,
      communityProducts,
      reactionLogs,
    ] = await Promise.all([
      this.getSkinProfile(),
      this.getConsents(),
      this.getAnalyses(),
      this.getSavedProducts(),
      idbGetKv("routine_state"),
      this.getFeedbackReports(),
      this.getUnknownIngredientStats(),
      this.getProductSubmissions(),
      this.getCommunityProducts(),
      this.getReactionLogs(),
    ]);

    return {
      exportedAt: new Date().toISOString(),
      appVersion: "1.0.0",
      policyVersion: CURRENT_POLICY_VERSION,
      skinProfile,
      consents,
      analyses,
      savedProducts,
      routine,
      feedbackReports,
      unknownStats,
      productSubmissions,
      communityProducts,
      reactionLogs,
    };
  },

  async hardDeleteAllUserData(): Promise<void> {
    await idbClearAllStores();
    clearAllOnboardingFlags();
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem("safelytic_beginner_guide_v1");
        window.dispatchEvent(new Event("safelytic:guide-sync"));
      } catch {
        // Ignore storage errors
      }
    }
    notifyListeners();
  },
};
