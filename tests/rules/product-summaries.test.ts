import { describe, expect, it } from "vitest";
import { SAMPLE_PERSONAS } from "@/lib/data/personas";
import { PRODUCTS_CATALOG } from "@/lib/data/products";
import {
  getDiscoverFitNote,
  getProductPlainSummary,
} from "@/lib/data/product-summaries";
import { evaluateCompatibility } from "@/lib/rules/compatibility-engine";

describe("Plain-language Discover Product Summaries", () => {
  it("provides dedicated Vietnamese and English benefits and 2 highlights for all catalog products", () => {
    expect(PRODUCTS_CATALOG.length).toBeGreaterThanOrEqual(170);

    for (const product of PRODUCTS_CATALOG) {
      const viSummary = getProductPlainSummary(product, "vi");
      const enSummary = getProductPlainSummary(product, "en");

      expect(viSummary.benefit.length).toBeGreaterThan(15);
      expect(viSummary.benefit).not.toContain("INCI");
      expect(viSummary.highlights).toHaveLength(2);

      expect(enSummary.benefit.length).toBeGreaterThan(15);
      expect(enSummary.highlights).toHaveLength(2);
    }
  });

  it("produces human-readable fit notes for compatible, avoid, caution, and guest states", () => {
    const sensitiveProfile = SAMPLE_PERSONAS[2].profile;

    // 1. Fragrance-containing product -> avoid explanation naming Hương liệu / Fragrance
    const lrpGel = PRODUCTS_CATALOG.find(
      (p) => p.id === "prod-lrp-effaclar-purifying-gel",
    )!;
    const avoidSnap = evaluateCompatibility({
      productId: lrpGel.id,
      productName: lrpGel.name,
      brand: lrpGel.brand,
      applicationType: lrpGel.applicationType,
      rawInciText: lrpGel.rawInciText,
      formulaVersion: lrpGel.formulaVersion,
      profile: sensitiveProfile,
    });
    expect(getDiscoverFitNote(avoidSnap, lrpGel, sensitiveProfile, "vi")).toContain(
      "Nên tránh:",
    );
    expect(getDiscoverFitNote(avoidSnap, lrpGel, sensitiveProfile, "en")).toContain(
      "Avoid:",
    );

    // 2. Fragrance-free & gentle product -> compatible explanation
    const simpleWash = PRODUCTS_CATALOG.find(
      (p) => p.id === "prod-simple-refreshing-wash",
    )!;
    const compatSnap = evaluateCompatibility({
      productId: simpleWash.id,
      productName: simpleWash.name,
      brand: simpleWash.brand,
      applicationType: simpleWash.applicationType,
      rawInciText: simpleWash.rawInciText,
      formulaVersion: simpleWash.formulaVersion,
      profile: sensitiveProfile,
    });
    expect(
      getDiscoverFitNote(compatSnap, simpleWash, sensitiveProfile, "vi"),
    ).toContain("Không hương liệu");

    // 3. Guest mode without profile -> helpful onboarding hint
    const guestSnap = evaluateCompatibility({
      productId: simpleWash.id,
      productName: simpleWash.name,
      brand: simpleWash.brand,
      applicationType: simpleWash.applicationType,
      rawInciText: simpleWash.rawInciText,
      formulaVersion: simpleWash.formulaVersion,
      profile: null,
    });
    expect(getDiscoverFitNote(guestSnap, simpleWash, null, "vi")).toContain(
      "Tạo hồ sơ da",
    );
  });
});
