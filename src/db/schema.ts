import {
  boolean,
  integer,
  jsonb,
  numeric,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").primaryKey(),
  email: text("email").unique(),
  displayName: text("display_name"),
  role: text("role").notNull().default("user"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const skinProfiles = pgTable("skin_profiles", {
  id: uuid("id").primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  skinType: text("skin_type").notNull(),
  sensitivityLevel: text("sensitivity_level").notNull(),
  concerns: jsonb("concerns").$type<string[]>().notNull().default([]),
  goals: jsonb("goals").$type<string[]>().notNull().default([]),
  experienceLevel: text("experience_level").notNull().default("beginner"),
  consentAcceptedAt: timestamp("consent_accepted_at", { withTimezone: true }).notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const allergies = pgTable("allergies", {
  id: uuid("id").primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  ingredientName: text("ingredient_name").notNull(),
  matchedIngredientId: text("matched_ingredient_id"),
  certainty: text("certainty").notNull().default("confirmed"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const ingredients = pgTable("ingredients", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  inciName: text("inci_name").notNull().unique(),
  viName: text("vi_name").notNull(),
  category: text("category").notNull(),
  activeGroup: text("active_group").notNull(),
  benefits: jsonb("benefits").$type<string[]>().notNull().default([]),
  potentialRisks: jsonb("potential_risks").$type<string[]>().notNull().default([]),
  irritationLevel: text("irritation_level").notNull(),
  comedogenicRating: integer("comedogenic_rating").notNull().default(0),
  evidenceSummary: text("evidence_summary").notNull(),
  verified: boolean("verified").notNull().default(true),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const ingredientAliases = pgTable("ingredient_aliases", {
  id: uuid("id").primaryKey(),
  ingredientId: text("ingredient_id")
    .notNull()
    .references(() => ingredients.id, { onDelete: "cascade" }),
  aliasName: text("alias_name").notNull(),
  language: text("language").notNull().default("en"),
});

export const ingredientEvidences = pgTable("ingredient_evidences", {
  id: uuid("id").primaryKey(),
  ingredientId: text("ingredient_id")
    .notNull()
    .references(() => ingredients.id, { onDelete: "cascade" }),
  source: text("source").notNull(),
  reference: text("reference").notNull(),
  summary: text("summary").notNull(),
  url: text("url"),
});

export const userIngredientWatchlist = pgTable("user_ingredient_watchlist", {
  id: uuid("id").primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  ingredientId: text("ingredient_id")
    .notNull()
    .references(() => ingredients.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const products = pgTable("products", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  brand: text("brand").notNull(),
  category: text("category").notNull(),
  applicationType: text("application_type").notNull(),
  barcode: text("barcode").unique(),
  dataSource: text("data_source").notNull(),
  verified: boolean("verified").notNull().default(true),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const productFormulas = pgTable("product_formulas", {
  id: uuid("id").primaryKey(),
  productId: text("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  formulaVersion: text("formula_version").notNull(),
  formulaHash: text("formula_hash").notNull(),
  rawInciText: text("raw_inci_text").notNull(),
  formulaUpdatedAt: text("formula_updated_at").notNull(),
});

export const productIngredients = pgTable("product_ingredients", {
  id: uuid("id").primaryKey(),
  formulaId: uuid("formula_id")
    .notNull()
    .references(() => productFormulas.id, { onDelete: "cascade" }),
  position: integer("position").notNull(),
  rawName: text("raw_name").notNull(),
  matchedIngredientId: text("matched_ingredient_id").references(
    () => ingredients.id,
  ),
  section: text("section").notNull().default("standard"),
});

export const productScans = pgTable("product_scans", {
  id: uuid("id").primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  productId: text("product_id").references(() => products.id),
  inputMethod: text("input_method").notNull(),
  rawInciText: text("raw_inci_text").notNull(),
  extractionConfidence: numeric("extraction_confidence"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const productAnalyses = pgTable("product_analyses", {
  id: uuid("id").primaryKey(),
  scanId: uuid("scan_id")
    .notNull()
    .references(() => productScans.id, { onDelete: "cascade" }),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  productId: text("product_id").references(() => products.id),
  productName: text("product_name").notNull(),
  applicationType: text("application_type").notNull(),
  verdict: text("verdict").notNull(),
  confidence: text("confidence").notNull(),
  coverageRatio: numeric("coverage_ratio").notNull(),
  missingData: jsonb("missing_data").$type<string[]>().notNull().default([]),
  ruleVersion: text("rule_version").notNull(),
  formulaVersion: text("formula_version").notNull(),
  profileSnapshotHash: text("profile_snapshot_hash").notNull(),
  aiExplanation: text("ai_explanation").notNull(),
  explanationMode: text("explanation_mode").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const compatibilityRules = pgTable("compatibility_rules", {
  id: text("id").primaryKey(),
  ruleVersion: text("rule_version").notNull(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  severity: text("severity").notNull(),
  active: boolean("active").notNull().default(true),
});

export const analysisFindings = pgTable("analysis_findings", {
  id: uuid("id").primaryKey(),
  analysisId: uuid("analysis_id")
    .notNull()
    .references(() => productAnalyses.id, { onDelete: "cascade" }),
  ingredientId: text("ingredient_id").references(() => ingredients.id),
  rawName: text("raw_name").notNull(),
  severity: text("severity").notNull(),
  reasonCode: text("reason_code").notNull(),
  title: text("title").notNull(),
  explanation: text("explanation").notNull(),
  position: integer("position").notNull(),
  positionBand: text("position_band").notNull(),
  attenuatedByRinseOff: boolean("attenuated_by_rinse_off")
    .notNull()
    .default(false),
  ruleId: text("rule_id").notNull(),
});

export const routines = pgTable("routines", {
  id: uuid("id").primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const routineSteps = pgTable("routine_steps", {
  id: uuid("id").primaryKey(),
  routineId: uuid("routine_id")
    .notNull()
    .references(() => routines.id, { onDelete: "cascade" }),
  period: text("period").notNull(),
  stepOrder: integer("step_order").notNull(),
  category: text("category").notNull(),
  productId: text("product_id").references(() => products.id),
  customProductName: text("custom_product_name"),
  customInciText: text("custom_inci_text"),
  applicationType: text("application_type").notNull().default("leave_on"),
  frequency: text("frequency").notNull().default("daily"),
  daysOfWeek: jsonb("days_of_week").$type<number[]>().notNull().default([]),
});

export const routineCompletions = pgTable("routine_completions", {
  id: uuid("id").primaryKey(),
  stepId: uuid("step_id")
    .notNull()
    .references(() => routineSteps.id, { onDelete: "cascade" }),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  completedDate: text("completed_date").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const savedProducts = pgTable("saved_products", {
  id: uuid("id").primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  productId: text("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  note: text("note"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const userConsents = pgTable("user_consents", {
  id: uuid("id").primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  policyVersion: text("policy_version").notNull(),
  decree13Accepted: boolean("decree13_accepted").notNull(),
  imageProcessingAccepted: boolean("image_processing_accepted").notNull(),
  acceptedAt: timestamp("accepted_at", { withTimezone: true }).defaultNow().notNull(),
});

export const feedbackReports = pgTable("feedback_reports", {
  id: uuid("id").primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  targetType: text("target_type").notNull(),
  targetId: text("target_id").notNull(),
  targetLabel: text("target_label").notNull(),
  issueType: text("issue_type").notNull(),
  note: text("note").notNull(),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const partnerOffers = pgTable("partner_offers", {
  id: uuid("id").primaryKey(),
  productId: text("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  partnerCode: text("partner_code").notNull(),
  partnerSku: text("partner_sku").notNull(),
  productUrl: text("product_url").notNull(),
  referencePriceVnd: integer("reference_price_vnd"),
  inStock: boolean("in_stock").notNull().default(true),
  syncedAt: timestamp("synced_at", { withTimezone: true }).defaultNow().notNull(),
});

export const productSubmissions = pgTable("product_submissions", {
  id: uuid("id").primaryKey(),
  submittedByUserId: uuid("submitted_by_user_id").references(() => users.id, {
    onDelete: "set null",
  }),
  barcode: text("barcode").notNull().default(""),
  productName: text("product_name").notNull(),
  brand: text("brand").notNull(),
  category: text("category").notNull(),
  applicationType: text("application_type").notNull().default("leave_on"),
  rawInciText: text("raw_inci_text").notNull(),
  sourceType: text("source_type").notNull(),
  attribution: text("attribution").notNull(),
  status: text("status").notNull().default("pending"),
  reviewerNote: text("reviewer_note"),
  approvedProductId: text("approved_product_id").references(() => products.id, {
    onDelete: "set null",
  }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});
