import { z } from "zod";

export const CURRENT_RULE_VERSION = "2.1.0";
export const CURRENT_POLICY_VERSION = "2026.11-VN-ND13";

export const SyncStatusSchema = z.enum(["local_only", "pending_push", "synced"]);
export type SyncStatus = z.infer<typeof SyncStatusSchema>;

export const SkinTypeSchema = z.enum(["oily", "dry", "combination", "normal"]);
export type SkinType = z.infer<typeof SkinTypeSchema>;

export const SensitivityLevelSchema = z.enum(["low", "medium", "high"]);
export type SensitivityLevel = z.infer<typeof SensitivityLevelSchema>;

export const ExperienceLevelSchema = z.enum(["beginner", "intermediate", "enthusiast"]);
export type ExperienceLevel = z.infer<typeof ExperienceLevelSchema>;

export const SkinConcernSchema = z.enum([
  "acne",
  "hyperpigmentation",
  "aging",
  "dehydration",
  "redness",
  "pores",
  "dullness",
  "barrier_damage",
]);
export type SkinConcern = z.infer<typeof SkinConcernSchema>;

export const AllergyCertaintySchema = z.enum(["confirmed", "self_reported"]);
export type AllergyCertainty = z.infer<typeof AllergyCertaintySchema>;

export const AllergyEntrySchema = z.object({
  id: z.string().min(1),
  ingredientName: z.string().min(1),
  matchedIngredientId: z.string().optional(),
  certainty: AllergyCertaintySchema,
});
export type AllergyEntry = z.infer<typeof AllergyEntrySchema>;

export const SkinProfileSchema = z.object({
  id: z.string().min(1),
  personaId: z.string().optional(),
  displayName: z.string().optional(),
  skinType: SkinTypeSchema,
  sensitivityLevel: SensitivityLevelSchema,
  concerns: z.array(SkinConcernSchema),
  allergies: z.array(AllergyEntrySchema),
  watchlistIngredientIds: z.array(z.string()),
  goals: z.array(z.string()),
  experienceLevel: ExperienceLevelSchema,
  consentAcceptedAt: z.string().min(1),
  updatedAt: z.string().min(1),
  syncStatus: SyncStatusSchema,
});
export type SkinProfile = z.infer<typeof SkinProfileSchema>;

export const ActiveGroupSchema = z.enum([
  "aha",
  "bha",
  "pha",
  "retinoid",
  "vitamin_c",
  "niacinamide",
  "fragrance",
  "alcohol",
  "preservative",
  "uv_filter",
  "humectant",
  "emollient",
  "soothing",
  "benzoyl_peroxide",
  "azelaic_acid",
  "tranexamic_acid",
  "surfactant",
  "essential_oil",
  "other",
]);
export type ActiveGroup = z.infer<typeof ActiveGroupSchema>;

export const EvidenceSourceTypeSchema = z.enum([
  "CosIng",
  "CIR",
  "SCCS",
  "PubMed",
  "FDA",
]);
export type EvidenceSourceType = z.infer<typeof EvidenceSourceTypeSchema>;

export const EvidenceCitationSchema = z.object({
  source: EvidenceSourceTypeSchema,
  reference: z.string().min(1),
  summary: z.string().min(1),
  url: z.string().optional(),
});
export type EvidenceCitation = z.infer<typeof EvidenceCitationSchema>;

export const IrritationLevelSchema = z.enum(["low", "moderate", "high"]);
export type IrritationLevel = z.infer<typeof IrritationLevelSchema>;

export const IngredientSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  inciName: z.string().min(1),
  viName: z.string().min(1),
  aliases: z.array(z.string()),
  category: z.string().min(1),
  activeGroup: ActiveGroupSchema,
  benefits: z.array(z.string()),
  potentialRisks: z.array(z.string()),
  irritationLevel: IrritationLevelSchema,
  comedogenicRating: z.number().int().min(0).max(5),
  evidenceSummary: z.string().min(1),
  sources: z.array(EvidenceCitationSchema).min(1),
});
export type Ingredient = z.infer<typeof IngredientSchema>;

export const ProductCategorySchema = z.enum([
  "cleanser",
  "toner",
  "serum",
  "treatment",
  "moisturizer",
  "sunscreen",
]);
export type ProductCategory = z.infer<typeof ProductCategorySchema>;

export const ApplicationTypeSchema = z.enum(["leave_on", "rinse_off"]);
export type ApplicationType = z.infer<typeof ApplicationTypeSchema>;

export const InciSectionSchema = z.enum([
  "standard",
  "active",
  "inactive",
  "may_contain",
]);
export type InciSection = z.infer<typeof InciSectionSchema>;

export const MatchTierSchema = z.enum(["exact", "alias", "fuzzy", "unmatched"]);
export type MatchTier = z.infer<typeof MatchTierSchema>;

export const FormulaIngredientItemSchema = z.object({
  position: z.number().int().min(1),
  rawName: z.string().min(1),
  matchedIngredientId: z.string().nullable(),
  section: InciSectionSchema,
  matchTier: MatchTierSchema.optional(),
});
export type FormulaIngredientItem = z.infer<typeof FormulaIngredientItemSchema>;

export const PartnerOfferSchema = z.object({
  id: z.string().min(1),
  productId: z.string().min(1),
  partnerCode: z.enum([
    "longchau",
    "hasaki",
    "guardian",
    "official_mall",
    "other",
  ]),
  partnerSku: z.string().min(1),
  productUrl: z.string().url(),
  referencePriceVnd: z.number().int().nonnegative().optional(),
  inStock: z.boolean().default(true),
  syncedAt: z.string().min(1),
});
export type PartnerOffer = z.infer<typeof PartnerOfferSchema>;

export const ProductSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  brand: z.string().min(1),
  category: ProductCategorySchema,
  applicationType: ApplicationTypeSchema,
  barcode: z.string().min(1),
  formulaVersion: z.string().min(1),
  formulaHash: z.string().min(1),
  formulaUpdatedAt: z.string().min(1),
  dataSource: z.string().min(1),
  imageUrl: z.string().optional(),
  originTag: z.enum(["curated", "community", "open_beauty_facts"]).optional(),
  partnerOffers: z.array(PartnerOfferSchema).optional(),
  rawInciText: z.string().min(1),
  ingredients: z.array(FormulaIngredientItemSchema),
});
export type Product = z.infer<typeof ProductSchema>;

export const VerdictSchema = z.enum(["compatible", "caution", "avoid", "unknown"]);
export type Verdict = z.infer<typeof VerdictSchema>;

export const ConfidenceLevelSchema = z.enum(["high", "medium", "low"]);
export type ConfidenceLevel = z.infer<typeof ConfidenceLevelSchema>;

export const PositionBandSchema = z.enum(["top_5", "mid", "below_1_percent"]);
export type PositionBand = z.infer<typeof PositionBandSchema>;

export const AnalysisFindingSchema = z.object({
  id: z.string().min(1),
  ingredientId: z.string().nullable(),
  rawName: z.string().min(1),
  severity: z.enum(["avoid", "caution", "benefit", "info"]),
  reasonCode: z.string().min(1),
  title: z.string().min(1),
  explanation: z.string().min(1),
  position: z.number().int().min(1),
  positionBand: PositionBandSchema,
  section: InciSectionSchema,
  attenuatedByRinseOff: z.boolean(),
  ruleId: z.string().min(1),
  citations: z.array(EvidenceCitationSchema),
});
export type AnalysisFinding = z.infer<typeof AnalysisFindingSchema>;

export const AnalysisSnapshotSchema = z.object({
  id: z.string().min(1),
  scanId: z.string().min(1),
  productId: z.string().optional(),
  productName: z.string().min(1),
  brand: z.string().optional(),
  applicationType: ApplicationTypeSchema,
  rawInciText: z.string().min(1),
  resolvedIngredients: z.array(FormulaIngredientItemSchema),
  verdict: VerdictSchema,
  confidence: ConfidenceLevelSchema,
  coverageRatio: z.number().min(0).max(1),
  findings: z.array(AnalysisFindingSchema),
  missingData: z.array(z.string()),
  ruleVersion: z.string().min(1),
  formulaVersion: z.string().min(1),
  profileSnapshotHash: z.string().min(1),
  aiExplanation: z.string().min(1),
  explanationMode: z.enum(["gemini_ai", "fallback_template"]),
  disclaimer: z.string().min(1),
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
  syncStatus: SyncStatusSchema,
});
export type AnalysisSnapshot = z.infer<typeof AnalysisSnapshotSchema>;

export const RoutinePeriodSchema = z.enum(["morning", "evening"]);
export type RoutinePeriod = z.infer<typeof RoutinePeriodSchema>;

export const RoutineFrequencySchema = z.enum([
  "daily",
  "alternate_days",
  "weekly_2_3",
  "custom",
]);
export type RoutineFrequency = z.infer<typeof RoutineFrequencySchema>;

export const RoutineStepSchema = z.object({
  id: z.string().min(1),
  period: RoutinePeriodSchema,
  stepOrder: z.number().int().min(1),
  category: ProductCategorySchema,
  productId: z.string().optional(),
  customProductName: z.string().optional(),
  customInciText: z.string().optional(),
  applicationType: ApplicationTypeSchema,
  frequency: RoutineFrequencySchema,
  daysOfWeek: z.array(z.number().int().min(0).max(6)),
  completedDates: z.array(z.string()),
});
export type RoutineStep = z.infer<typeof RoutineStepSchema>;

export const RoutineStateSchema = z.object({
  id: z.string().min(1),
  morning: z.array(RoutineStepSchema),
  evening: z.array(RoutineStepSchema),
  updatedAt: z.string().min(1),
  syncStatus: SyncStatusSchema,
});
export type RoutineState = z.infer<typeof RoutineStateSchema>;

export const RoutineConflictItemSchema = z.object({
  id: z.string().min(1),
  type: z.enum([
    "active_duplication",
    "same_session_layering",
    "allergy_match",
    "watchlist_match",
    "smart_split",
  ]),
  severity: z.enum(["high", "moderate", "info"]),
  period: z.enum(["morning", "evening", "cross_period"]),
  title: z.string().min(1),
  explanation: z.string().min(1),
  stepIds: z.array(z.string()),
  ingredientNames: z.array(z.string()),
  recommendation: z.string().min(1),
});
export type RoutineConflictItem = z.infer<typeof RoutineConflictItemSchema>;

export const SavedProductEntrySchema = z.object({
  id: z.string().min(1),
  productId: z.string().min(1),
  note: z.string().optional(),
  createdAt: z.string().min(1),
  syncStatus: SyncStatusSchema,
});
export type SavedProductEntry = z.infer<typeof SavedProductEntrySchema>;

export const FeedbackReportSchema = z.object({
  id: z.string().min(1),
  targetType: z.enum(["analysis", "product", "ingredient"]),
  targetId: z.string().min(1),
  targetLabel: z.string().min(1),
  issueType: z.enum(["wrong_inci", "wrong_verdict", "reformulated", "other"]),
  note: z.string().min(1),
  status: z.enum(["pending", "approved", "rejected"]),
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
  syncStatus: SyncStatusSchema,
});
export type FeedbackReport = z.infer<typeof FeedbackReportSchema>;

export const UnknownIngredientStatSchema = z.object({
  rawName: z.string().min(1),
  normalizedKey: z.string().min(1),
  count: z.number().int().min(1),
  lastSeenAt: z.string().min(1),
});
export type UnknownIngredientStat = z.infer<typeof UnknownIngredientStatSchema>;

export const ProductSubmissionSchema = z.object({
  id: z.string().min(1),
  barcode: z.string(),
  productName: z.string().min(1),
  brand: z.string().min(1),
  category: ProductCategorySchema,
  applicationType: ApplicationTypeSchema,
  rawInciText: z.string().min(3),
  imageUrl: z.string().optional(),
  sourceType: z.enum([
    "ocr_user",
    "open_beauty_facts",
    "manual_paste",
    "bulk_import",
  ]),
  attribution: z.string().min(1),
  status: z.enum(["pending", "approved", "rejected"]),
  reviewerNote: z.string().optional(),
  approvedProductId: z.string().optional(),
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
  syncStatus: SyncStatusSchema,
});
export type ProductSubmission = z.infer<typeof ProductSubmissionSchema>;

export const UserConsentRecordSchema = z.object({
  id: z.string().min(1),
  policyVersion: z.string().min(1),
  decree13Accepted: z.boolean(),
  imageProcessingAccepted: z.boolean(),
  acceptedAt: z.string().min(1),
  syncStatus: SyncStatusSchema,
});
export type UserConsentRecord = z.infer<typeof UserConsentRecordSchema>;

export const ReactionStatusSchema = z.enum([
  "soothing",
  "tingling",
  "breakout",
  "irritated",
]);
export type ReactionStatus = z.infer<typeof ReactionStatusSchema>;

export const ProductReactionLogSchema = z.object({
  id: z.string().min(1),
  productId: z.string().optional(),
  productName: z.string().min(1),
  brand: z.string().optional(),
  status: ReactionStatusSchema,
  dayCount: z.number().int().min(1).max(365),
  note: z.string(),
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
  syncStatus: SyncStatusSchema,
});
export type ProductReactionLog = z.infer<typeof ProductReactionLogSchema>;

export interface ExportedUserDataBundle {
  exportedAt: string;
  appVersion: string;
  policyVersion: string;
  skinProfile: SkinProfile | null;
  consents: UserConsentRecord[];
  analyses: AnalysisSnapshot[];
  savedProducts: SavedProductEntry[];
  routine: RoutineState | null;
  feedbackReports: FeedbackReport[];
  unknownStats: UnknownIngredientStat[];
  productSubmissions: ProductSubmission[];
  communityProducts: Product[];
  reactionLogs?: ProductReactionLog[];
}
