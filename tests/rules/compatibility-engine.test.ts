import { afterEach, describe, expect, it, vi } from "vitest";
import { runTwoPhaseAnalysisPipeline } from "@/lib/ai/pipeline";
import { INGREDIENTS_KB } from "@/lib/data/ingredients";
import { SAMPLE_PERSONAS } from "@/lib/data/personas";
import { PRODUCTS_CATALOG } from "@/lib/data/products";
import {
  evaluateCompatibility,
  isAnalysisStale,
} from "@/lib/rules/compatibility-engine";

describe("SafeLytic Knowledge Base & Deterministic Compatibility Engine", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });
  it("seeds 60+ real INCI ingredients, 20+ VN products across 6 categories, and 3 personas", () => {
    expect(INGREDIENTS_KB.length).toBeGreaterThanOrEqual(60);
    for (const ing of INGREDIENTS_KB) {
      expect(ing.sources.length).toBeGreaterThanOrEqual(1);
    }

    expect(PRODUCTS_CATALOG.length).toBeGreaterThanOrEqual(20);
    const categories = new Set(PRODUCTS_CATALOG.map((p) => p.category));
    expect(categories.size).toBe(6);

    expect(SAMPLE_PERSONAS.length).toBe(3);
  });

  it("enforces hard-block 'avoid' when a confirmed allergy is present", () => {
    const sensitivePersona = SAMPLE_PERSONAS[2].profile; // Confirmed allergy to Parfum & Limonene
    const snapshot = evaluateCompatibility({
      productName: "Fragranced Gel Cleanser",
      applicationType: "rinse_off",
      rawInciText: "Aqua, Glycerin, Cocamidopropyl Betaine, Parfum, Citric Acid",
      profile: sensitivePersona,
    });

    expect(snapshot.verdict).toBe("avoid");
    expect(
      snapshot.findings.some(
        (f) => f.reasonCode === "CONFIRMED_ALLERGY_MATCH" && f.severity === "avoid",
      ),
    ).toBe(true);
  });

  it("enforces 'avoid' when an ingredient matches the user's personal watchlist", () => {
    const beginnerPersona = SAMPLE_PERSONAS[0].profile; // Watchlist has Coconut Oil & Isopropyl Myristate
    const snapshot = evaluateCompatibility({
      productName: "Rich Cream with Coconut Oil",
      applicationType: "leave_on",
      rawInciText: "Aqua, Glycerin, Cocos Nucifera Oil, Panthenol, Phenoxyethanol",
      profile: beginnerPersona,
    });

    expect(snapshot.verdict).toBe("avoid");
    expect(
      snapshot.findings.some((f) => f.reasonCode === "USER_WATCHLIST_MATCH"),
    ).toBe(true);
  });

  it("attenuates non-allergy irritants in rinse_off products compared to leave_on products", () => {
    const highSensProfile = {
      ...SAMPLE_PERSONAS[0].profile,
      sensitivityLevel: "high" as const,
      allergies: [],
      watchlistIngredientIds: [],
    };

    const leaveOnSnap = evaluateCompatibility({
      productName: "Leave-On Salicylic Serum",
      applicationType: "leave_on",
      rawInciText: "Aqua, Glycerin, Salicylic Acid, Panthenol, Phenoxyethanol",
      profile: highSensProfile,
    });

    const rinseOffSnap = evaluateCompatibility({
      productName: "Rinse-Off Salicylic Wash",
      applicationType: "rinse_off",
      rawInciText: "Aqua, Glycerin, Salicylic Acid, Panthenol, Phenoxyethanol",
      profile: highSensProfile,
    });

    expect(leaveOnSnap.verdict).toBe("caution");
    expect(rinseOffSnap.verdict).toBe("compatible");
    expect(
      rinseOffSnap.findings.some((f) => f.attenuatedByRinseOff === true),
    ).toBe(true);
  });

  it("returns 'unknown' when KB coverage is below 50% and no avoid trigger exists", () => {
    const snapshot = evaluateCompatibility({
      productName: "Mystery Botanical Formula",
      applicationType: "leave_on",
      rawInciText:
        "Aqua, Unrecognized Herb Extract Alpha, Exotic Root Ferment Beta, Rare Peptide Gamma",
      profile: SAMPLE_PERSONAS[0].profile,
    });

    expect(snapshot.verdict).toBe("unknown");
    expect(snapshot.coverageRatio).toBeLessThan(0.5);
    expect(snapshot.missingData.length).toBe(3);
  });

  it("detects stale analysis snapshots when profile or formula version changes", () => {
    const initialProfile = SAMPLE_PERSONAS[0].profile;
    const snap = evaluateCompatibility({
      productName: "Test Serum",
      applicationType: "leave_on",
      rawInciText: "Aqua, Glycerin, Niacinamide, Panthenol",
      formulaVersion: "2026.1",
      profile: initialProfile,
    });

    expect(isAnalysisStale(snap, initialProfile, "2026.1").isStale).toBe(false);
    expect(isAnalysisStale(snap, initialProfile, "2026.2").isStale).toBe(true);
    expect(isAnalysisStale(snap, SAMPLE_PERSONAS[2].profile, "2026.1").isStale).toBe(
      true,
    );
  });

  it("completes Phase 1 in under 200ms and falls back to deterministic Vietnamese template without API keys", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");
    const res = await runTwoPhaseAnalysisPipeline({
      productName: "SKIN1004 Centella Ampoule",
      applicationType: "leave_on",
      rawInciText:
        "Aqua, Glycerin, Butylene Glycol, Centella Asiatica Extract, Ethylhexylglycerin",
      profile: SAMPLE_PERSONAS[0].profile,
    });

    expect(res.phase1LatencyMs).toBeLessThan(200);
    expect(res.snapshot.explanationMode).toBe("fallback_template");
    expect(res.snapshot.aiExplanation).toContain("CÓ THỂ PHÙ HỢP");
  });
});
