import { describe, expect, it } from "vitest";
import { SAMPLE_PERSONAS } from "@/lib/data/personas";
import { PRODUCTS_CATALOG } from "@/lib/data/products";
import {
  compareTwoProducts,
  inspectFormulaFreeFrom,
  matchesFreeFromFilters,
} from "@/lib/rules/product-comparison";

describe("Free-From sensitive skin chemistry filters", () => {
  it("flags drying alcohols without false-positiving on benign fatty alcohols like Cetearyl or Cetyl Alcohol", () => {
    const gentleLotionInci =
      "Aqua, Glycerin, Cetearyl Alcohol, Cetyl Alcohol, Stearyl Alcohol, Caprylic/Capric Triglyceride, Ceramide NP, Phenoxyethanol";
    const dryingAlcoholSerumInci =
      "Aqua, Propanediol, Alcohol Denat., Niacinamide, Zinc PCA";

    const gentleCheck = inspectFormulaFreeFrom(gentleLotionInci);
    expect(gentleCheck.hasDryingAlcohol).toBe(false);
    expect(matchesFreeFromFilters(gentleLotionInci, ["no_alcohol"])).toBe(true);

    const dryingCheck = inspectFormulaFreeFrom(dryingAlcoholSerumInci);
    expect(dryingCheck.hasDryingAlcohol).toBe(true);
    expect(matchesFreeFromFilters(dryingAlcoholSerumInci, ["no_alcohol"])).toBe(
      false,
    );
  });

  it("flags harsh sulfate surfactants while ignoring mineral salts like Magnesium Sulfate", () => {
    const balmWithMineralSalt =
      "Aqua, Glycerin, Magnesium Sulfate, Zinc Sulfate, Panthenol, Madecassoside";
    const harshSlsGel =
      "Aqua, Sodium Laureth Sulfate, Cocamidopropyl Betaine, Parfum";

    expect(
      matchesFreeFromFilters(balmWithMineralSalt, ["no_sulfate"]),
    ).toBe(true);
    expect(matchesFreeFromFilters(harshSlsGel, ["no_sulfate"])).toBe(false);
    expect(matchesFreeFromFilters(harshSlsGel, ["no_fragrance"])).toBe(false);
  });

  it("correctly evaluates paraben and compound filters", () => {
    const cleanWash = PRODUCTS_CATALOG.find(
      (p) => p.id === "prod-simple-refreshing-wash",
    )!;
    expect(
      matchesFreeFromFilters(cleanWash.rawInciText, [
        "no_fragrance",
        "no_alcohol",
        "no_sulfate",
        "no_paraben",
      ]),
    ).toBe(true);

    const parabenFormula = "Aqua, Glycerin, Methylparaben, Propylparaben";
    expect(matchesFreeFromFilters(parabenFormula, ["no_paraben"])).toBe(false);
  });
});

describe("Side-by-side product comparison engine", () => {
  it("highlights shared ingredients, fragrance differences, and profile match for two catalog products", () => {
    const sensitiveProfile = SAMPLE_PERSONAS[2].profile;
    const simpleWash = PRODUCTS_CATALOG.find(
      (p) => p.id === "prod-simple-refreshing-wash",
    )!;
    const lrpGel = PRODUCTS_CATALOG.find(
      (p) => p.id === "prod-lrp-effaclar-purifying-gel",
    )!;

    const result = compareTwoProducts(
      simpleWash,
      lrpGel,
      sensitiveProfile,
      "vi",
    );

    expect(result.left.freeFrom.hasFragrance).toBe(false);
    expect(result.right.freeFrom.hasFragrance).toBe(true);
    expect(result.right.cautionOrAvoidNames.length).toBeGreaterThan(0);
    expect(result.highlights.length).toBeGreaterThan(0);
    expect(result.sharedIngredients.length).toBeGreaterThan(0);
  });
});
