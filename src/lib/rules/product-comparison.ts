import { INGREDIENT_BY_ID } from "@/lib/data/ingredients";
import type { Locale } from "@/lib/i18n/types";
import { evaluateCompatibility } from "@/lib/rules/compatibility-engine";
import {
  normalizeInciKey,
  parseAndResolveInciList,
} from "@/lib/rules/inci-normalizer";
import {
  computeProductGoalMatch,
  type ProductGoalMatchResult,
} from "@/lib/rules/skin-advisor";
import type { AnalysisSnapshot, Product, SkinProfile } from "@/types/domain";

export type FreeFromFilterKey =
  | "no_fragrance"
  | "no_alcohol"
  | "no_sulfate"
  | "no_paraben";

export interface FreeFromOption {
  key: FreeFromFilterKey;
  labelVi: string;
  labelEn: string;
}

export const FREE_FROM_OPTIONS: FreeFromOption[] = [
  { key: "no_fragrance", labelVi: "Không hương liệu", labelEn: "Fragrance-free" },
  { key: "no_alcohol", labelVi: "Không cồn khô", labelEn: "Drying-alcohol-free" },
  { key: "no_sulfate", labelVi: "Không sulfate", labelEn: "Sulfate-free" },
  { key: "no_paraben", labelVi: "Không paraben", labelEn: "Paraben-free" },
];

const FRAGRANCE_TOKENS = new Set([
  "fragrance",
  "parfum",
  "perfume",
  "aroma",
  "linalool",
  "limonene",
  "geraniol",
  "citronellol",
  "eugenol",
  "citral",
  "coumarin",
  "benzyl salicylate",
  "hexyl cinnamal",
  "hydroxycitronellal",
]);

const DRYING_ALCOHOL_TOKENS = new Set([
  "alcohol",
  "alcohol denat",
  "alcohol denat.",
  "denatured alcohol",
  "sd alcohol",
  "sd alcohol 40",
  "sd alcohol 40-b",
  "sd alcohol 40b",
  "ethanol",
  "ethyl alcohol",
  "isopropyl alcohol",
  "isopropanol",
]);

const HARSH_SULFATE_TOKENS = new Set([
  "sodium lauryl sulfate",
  "sodium laureth sulfate",
  "ammonium lauryl sulfate",
  "ammonium laureth sulfate",
  "sodium coco-sulfate",
  "sodium coco sulfate",
  "tea-lauryl sulfate",
  "sls",
  "sles",
]);

const PARABEN_TOKENS = new Set([
  "methylparaben",
  "propylparaben",
  "butylparaben",
  "ethylparaben",
  "isobutylparaben",
  "isopropylparaben",
  "benzylparaben",
]);

export function inspectFormulaFreeFrom(rawInciText: string): {
  hasFragrance: boolean;
  hasDryingAlcohol: boolean;
  hasHarshSulfate: boolean;
  hasParaben: boolean;
} {
  const parsed = parseAndResolveInciList(rawInciText);
  let hasFragrance = false;
  let hasDryingAlcohol = false;
  let hasHarshSulfate = false;
  let hasParaben = false;

  for (const item of parsed.items) {
    const key = normalizeInciKey(item.rawName);
    const kb = item.matchedIngredientId
      ? INGREDIENT_BY_ID.get(item.matchedIngredientId)
      : undefined;

    if (
      kb?.activeGroup === "fragrance" ||
      FRAGRANCE_TOKENS.has(key) ||
      key.includes("parfum") ||
      key.includes("fragrance")
    ) {
      hasFragrance = true;
    }

    if (
      DRYING_ALCOHOL_TOKENS.has(key) ||
      key.startsWith("sd alcohol") ||
      key.startsWith("alcohol denat")
    ) {
      hasDryingAlcohol = true;
    }

    if (HARSH_SULFATE_TOKENS.has(key)) {
      hasHarshSulfate = true;
    }

    if (PARABEN_TOKENS.has(key) || key.endsWith("paraben")) {
      hasParaben = true;
    }
  }

  return {
    hasFragrance,
    hasDryingAlcohol,
    hasHarshSulfate,
    hasParaben,
  };
}

export function matchesFreeFromFilters(
  rawInciText: string,
  filters: FreeFromFilterKey[],
): boolean {
  if (filters.length === 0) return true;
  const traits = inspectFormulaFreeFrom(rawInciText);

  for (const filter of filters) {
    if (filter === "no_fragrance" && traits.hasFragrance) return false;
    if (filter === "no_alcohol" && traits.hasDryingAlcohol) return false;
    if (filter === "no_sulfate" && traits.hasHarshSulfate) return false;
    if (filter === "no_paraben" && traits.hasParaben) return false;
  }

  return true;
}

export interface ProductComparisonSide {
  product: Product;
  snapshot: AnalysisSnapshot;
  goalMatch: ProductGoalMatchResult;
  freeFrom: ReturnType<typeof inspectFormulaFreeFrom>;
  benefitActives: string[];
  cautionOrAvoidNames: string[];
}

export interface ProductComparisonResult {
  left: ProductComparisonSide;
  right: ProductComparisonSide;
  sharedIngredients: string[];
  highlights: string[];
}

function buildSide(
  product: Product,
  profile: SkinProfile | null,
  locale: Locale,
): ProductComparisonSide {
  const snapshot = evaluateCompatibility({
    productId: product.id,
    productName: `${product.brand} — ${product.name}`,
    brand: product.brand,
    applicationType: product.applicationType,
    rawInciText: product.rawInciText,
    formulaVersion: product.formulaVersion,
    profile,
  });
  const goalMatch = computeProductGoalMatch(snapshot, product, profile, locale);
  const freeFrom = inspectFormulaFreeFrom(product.rawInciText);

  let benefitActives = Array.from(
    new Set(
      snapshot.findings
        .filter((f) => f.severity === "benefit")
        .map((f) => f.rawName),
    ),
  );

  // For guest users without a profile, surface top recognized functional actives from the KB
  if (benefitActives.length === 0) {
    const beneficialGroups = new Set([
      "niacinamide",
      "humectant",
      "soothing",
      "aha",
      "bha",
      "pha",
      "retinoid",
      "vitamin_c",
      "azelaic_acid",
      "tranexamic_acid",
      "uv_filter",
      "emollient",
    ]);
    benefitActives = Array.from(
      new Set(
        snapshot.resolvedIngredients
          .map((item) =>
            item.matchedIngredientId
              ? INGREDIENT_BY_ID.get(item.matchedIngredientId)
              : undefined,
          )
          .filter(
            (kb): kb is NonNullable<typeof kb> =>
              Boolean(kb) &&
              beneficialGroups.has(kb!.activeGroup) &&
              kb!.inciName.toLowerCase() !== "aqua",
          )
          .map((kb) => kb.inciName),
      ),
    ).slice(0, 6);
  }

  const cautionOrAvoidNames = Array.from(
    new Set(
      snapshot.findings
        .filter((f) => f.severity === "avoid" || f.severity === "caution")
        .map((f) => f.rawName),
    ),
  );

  return {
    product,
    snapshot,
    goalMatch,
    freeFrom,
    benefitActives,
    cautionOrAvoidNames,
  };
}

export function compareTwoProducts(
  productA: Product,
  productB: Product,
  profile: SkinProfile | null,
  locale: Locale = "vi",
): ProductComparisonResult {
  const left = buildSide(productA, profile, locale);
  const right = buildSide(productB, profile, locale);

  const leftResolvedNames = new Map<string, string>();
  for (const item of left.snapshot.resolvedIngredients) {
    if (item.matchedIngredientId) {
      const kb = INGREDIENT_BY_ID.get(item.matchedIngredientId);
      if (kb) leftResolvedNames.set(kb.id, kb.inciName);
    }
  }

  const sharedIngredients: string[] = [];
  const seenShared = new Set<string>();
  for (const item of right.snapshot.resolvedIngredients) {
    if (
      item.matchedIngredientId &&
      leftResolvedNames.has(item.matchedIngredientId) &&
      !seenShared.has(item.matchedIngredientId)
    ) {
      seenShared.add(item.matchedIngredientId);
      sharedIngredients.push(leftResolvedNames.get(item.matchedIngredientId)!);
    }
  }

  const isEn = locale === "en";
  const highlights: string[] = [];

  if (left.freeFrom.hasFragrance !== right.freeFrom.hasFragrance) {
    const cleanOne = !left.freeFrom.hasFragrance
      ? left.product.name
      : right.product.name;
    highlights.push(
      isEn
        ? `${cleanOne} is fragrance-free, while the other includes fragrance/perfume.`
        : `${cleanOne} không chứa hương liệu, trong khi sản phẩm còn lại có hương liệu.`,
    );
  }

  if (left.freeFrom.hasDryingAlcohol !== right.freeFrom.hasDryingAlcohol) {
    const cleanOne = !left.freeFrom.hasDryingAlcohol
      ? left.product.name
      : right.product.name;
    highlights.push(
      isEn
        ? `${cleanOne} omits volatile drying alcohols.`
        : `${cleanOne} không chứa cồn khô bay hơi (Alcohol Denat. / Ethanol).`,
    );
  }

  if (
    profile &&
    left.goalMatch.score !== null &&
    right.goalMatch.score !== null &&
    Math.abs(left.goalMatch.score - right.goalMatch.score) >= 8
  ) {
    const higher =
      left.goalMatch.score > right.goalMatch.score ? left : right;
    highlights.push(
      isEn
        ? `${higher.product.name} aligns closer with your profile (${higher.goalMatch.score}%).`
        : `${higher.product.name} bám sát mục tiêu hồ sơ da của bạn hơn (${higher.goalMatch.score}%).`,
    );
  }

  if (left.product.applicationType !== right.product.applicationType) {
    highlights.push(
      isEn
        ? "One formula is leave-on while the other is rinse-off, affecting contact exposure."
        : "Một lọ là sản phẩm lưu lại trên da còn lọ kia rửa trôi — mức độ tiếp xúc hoạt chất khác nhau.",
    );
  }

  if (highlights.length === 0) {
    highlights.push(
      isEn
        ? `Both formulas share ${sharedIngredients.length} recognized ingredients.`
        : `Hai sản phẩm dùng chung ${sharedIngredients.length} thành phần đã đối chiếu trong từ điển INCI.`,
    );
  }

  return {
    left,
    right,
    sharedIngredients,
    highlights,
  };
}
