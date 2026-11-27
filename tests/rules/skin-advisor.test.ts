import { describe, expect, it } from "vitest";
import { INGREDIENT_BY_ID } from "@/lib/data/ingredients";
import { SAMPLE_PERSONAS } from "@/lib/data/personas";
import { PRODUCT_BY_ID } from "@/lib/data/products";
import { evaluateCompatibility } from "@/lib/rules/compatibility-engine";
import {
  buildSkinIngredientGuide,
  computeProductGoalMatch,
  deriveSkinTraitsFromQuiz,
  evaluateIngredientFitForProfile,
  inferQuizAnswersFromProfile,
  searchQuickIngredientsVi,
} from "@/lib/rules/skin-advisor";

describe("SafeLytic Skin Advisor & Personalized Quiz", () => {
  it("derives skin type, sensitivity, and experience cleanly from symptom answers", () => {
    const derived = deriveSkinTraitsFromQuiz({
      oilResponse: "shine_all",
      reactivity: "frequent_red",
      activesHabit: "basic_only",
    });

    expect(derived.skinType).toBe("oily");
    expect(derived.sensitivityLevel).toBe("high");
    expect(derived.experienceLevel).toBe("beginner");

    const back = inferQuizAnswersFromProfile({
      ...SAMPLE_PERSONAS[0].profile,
      ...derived,
    });
    expect(back.oilResponse).toBe("shine_all");
    expect(back.reactivity).toBe("frequent_red");
    expect(back.activesHabit).toBe("basic_only");
  });

  it("recommends tailored seek/caution/avoid ingredient buckets for oily sensitive acne skin", () => {
    const sensitiveOilyAcne = {
      ...SAMPLE_PERSONAS[0].profile,
      skinType: "oily" as const,
      sensitivityLevel: "high" as const,
      concerns: ["acne" as const, "pores" as const, "redness" as const],
    };

    const guide = buildSkinIngredientGuide(sensitiveOilyAcne, "vi");
    expect(guide.seek.some((i) => i.id === "ing-niacinamide")).toBe(true);
    expect(guide.seek.some((i) => i.id === "ing-centella-asiatica")).toBe(true);
    expect(guide.caution.some((i) => i.id === "ing-salicylic-acid")).toBe(true);
    expect(guide.avoid.some((i) => i.id === "ing-parfum")).toBe(true);
  });

  it("computes product goal match scores honestly and filters avoid items low", () => {
    const sensitiveProfile = SAMPLE_PERSONAS[2].profile; // Confirmed Parfum allergy
    const melanoCc = PRODUCT_BY_ID.get("prod-melano-cc-vitamin-c-essence")!;
    const centella = PRODUCT_BY_ID.get("prod-skin1004-centella-ampoule")!;

    const snapAvoid = evaluateCompatibility({
      productId: melanoCc.id,
      productName: melanoCc.name,
      applicationType: melanoCc.applicationType,
      rawInciText: melanoCc.rawInciText,
      profile: sensitiveProfile,
    });
    const matchAvoid = computeProductGoalMatch(
      snapAvoid,
      melanoCc,
      sensitiveProfile,
      "vi",
    );
    expect(matchAvoid.tone).toBe("low");
    expect(matchAvoid.score).toBeLessThanOrEqual(25);

    const snapCompat = evaluateCompatibility({
      productId: centella.id,
      productName: centella.name,
      applicationType: centella.applicationType,
      rawInciText: centella.rawInciText,
      profile: sensitiveProfile,
    });
    const matchCompat = computeProductGoalMatch(
      snapCompat,
      centella,
      sensitiveProfile,
      "vi",
    );
    expect(matchCompat.tone).toBe("high");
    expect(matchCompat.score).toBeGreaterThanOrEqual(80);
  });

  it("supports Vietnamese ingredient autocomplete and fit classification", () => {
    const hits = searchQuickIngredientsVi("cồn", 5);
    expect(hits.length).toBeGreaterThan(0);

    const niacinamide = INGREDIENT_BY_ID.get("ing-niacinamide")!;
    const fit = evaluateIngredientFitForProfile(
      niacinamide,
      SAMPLE_PERSONAS[0].profile,
      "vi",
    );
    expect(fit.tier).toBe("seek");
  });
});
