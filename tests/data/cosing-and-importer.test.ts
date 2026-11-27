import { describe, expect, it } from "vitest";
import { runTwoPhaseAnalysisPipeline } from "@/lib/ai/pipeline";
import {
  parseBulkCatalogInput,
  parseCosIngCsv,
  parseCsvTable,
} from "@/lib/data/cosing-importer";
import {
  getCosIngRegistryStats,
  searchFullCosIngRegistry,
} from "@/lib/data/cosing-registry-server";
import { INGREDIENTS_KB } from "@/lib/data/ingredients";
import { PRODUCTS_CATALOG, resolveProductImageUrl } from "@/lib/data/products";
import { normalizeInciKey } from "@/lib/rules/inci-normalizer";

describe("Expanded CosIng Knowledge Base & Bulk Importers", () => {
  it("contains 160+ unique, citation-backed INCI ingredients without duplicate IDs, slugs, or INCI keys", () => {
    expect(INGREDIENTS_KB.length).toBeGreaterThanOrEqual(160);

    const seenIds = new Set<string>();
    const seenSlugs = new Set<string>();
    const seenInciKeys = new Set<string>();

    for (const ing of INGREDIENTS_KB) {
      expect(seenIds.has(ing.id), `Duplicate id: ${ing.id}`).toBe(false);
      seenIds.add(ing.id);

      expect(seenSlugs.has(ing.slug), `Duplicate slug: ${ing.slug}`).toBe(false);
      seenSlugs.add(ing.slug);

      const norm = normalizeInciKey(ing.inciName);
      expect(seenInciKeys.has(norm), `Duplicate inciName: ${ing.inciName}`).toBe(
        false,
      );
      seenInciKeys.add(norm);

      expect(ing.sources.length).toBeGreaterThanOrEqual(1);
      expect(ing.viName.length).toBeGreaterThan(2);
    }
  });

  it("parses EU CosIng CSV with quoted functions and skips already-curated substances", () => {
    const sampleCsv = [
      "COSING Ref No,INCI name,INN name,CAS No,Function,Restriction,Chem/IUPAC Name / Description",
      '101,Synthetic Test Peptide-999,,623172-99-9,"EMOLLIENT, SKIN CONDITIONING",,Biomimetic peptide',
      '102,Niacinamide,,98-92-0,"SKIN CONDITIONING",,Duplicate of existing KB entry',
      '103,Polysilicone-19,,12345-67-8,"UV FILTER",,Sunscreen filter',
      '104,,,999-99-9,"OTHER",,Missing INCI name row',
    ].join("\n");

    const res = parseCosIngCsv(sampleCsv);
    expect(res.imported).toHaveLength(2);
    expect(res.skippedExistingCount).toBe(1);
    expect(res.invalidRowCount).toBe(1);

    expect(res.imported[0].inciName).toBe("Synthetic Test Peptide-999");
    expect(res.imported[0].activeGroup).toBe("emollient");
    expect(res.imported[1].activeGroup).toBe("uv_filter");
  });

  it("parses RFC-4180 CSV and compiles validated VN skincare bulk catalog with high INCI coverage", () => {
    const csv = [
      "name,brand,category,applicationType,barcode,rawInciText,dataSource",
      'Test Calm Toner,Zakka Naturals,toner,leave_on,8938530112233,"Aqua, Centella Asiatica Extract, Panthenol, Glycerin, Niacinamide, 1,2-Hexanediol, Phenoxyethanol",Official Label',
      'Duplicate Wash,Simple,cleanser,rinse_off,8710908688898,"Aqua, Panthenol",Existing',
      'Bad Category Item,Test,lipstick,leave_on,12345678,"Aqua",Invalid',
    ].join("\n");

    const parsedRows = parseCsvTable(csv);
    expect(parsedRows).toHaveLength(3);

    const report = parseBulkCatalogInput(csv, new Set(["8710908688898"]));
    expect(report.products).toHaveLength(1);
    expect(report.skippedDuplicates).toBe(1);
    expect(report.errors).toHaveLength(1);
    expect(report.averageKbCoverage).toBe(100);
    const hexItem = report.products[0].ingredients.find(
      (i) => i.rawName === "1,2-Hexanediol",
    );
    expect(hexItem).toBeDefined();
    expect(hexItem?.matchTier).toBe("exact");
    expect(report.products[0].ingredients.every((i) => i.matchedIngredientId)).toBe(
      true,
    );
  });

  it("retroactively resolves studio packshots for known community and imported SKUs without stored imageUrl", () => {
    expect(
      resolveProductImageUrl({
        id: "prod-community-123",
        barcode: "COMMUNITY-123",
        brand: "Zakka Naturals",
        name: "Zakka Mandelic Exfoliant",
      }),
    ).toBe("/images/products/prod-zakka-mandelic-exfoliant.jpg");

    expect(
      resolveProductImageUrl({
        id: "prod-import-3337875863353",
        barcode: "3337875863353",
        brand: "La Roche-Posay",
        name: "Effaclar Duo+M",
      }),
    ).toBe("/images/products/prod-lrp-effaclar-duo-m.jpg");

    expect(
      resolveProductImageUrl({
        id: "prod-import-3401399373176",
        barcode: "3401399373176",
        brand: "Bioderma",
        name: "Atoderm Intensive Baume",
      }),
    ).toBe("/images/products/prod-bioderma-atoderm-baume.jpg");

    expect(
      resolveProductImageUrl({
        id: "prod-import-8938530112233",
        barcode: "8938530112233",
        brand: "Zakka Naturals",
        name: "Hydro-Calm Cica Toner",
      }),
    ).toBe("/images/products/prod-zakka-hydro-calm-toner.jpg");
  });

  it("validates 1,500+ real EU CosIng monographs, 180+ real OBF catalog SKUs, and 30,080 server registry entries", () => {
    expect(INGREDIENTS_KB.length).toBeGreaterThanOrEqual(1500);
    expect(PRODUCTS_CATALOG.length).toBeGreaterThanOrEqual(180);

    const seenBarcodes = new Set<string>();
    const seenSlugs = new Set<string>();
    const obfProducts = PRODUCTS_CATALOG.filter(
      (p) => p.originTag === "open_beauty_facts",
    );
    expect(obfProducts.length).toBeGreaterThanOrEqual(150);

    for (const p of PRODUCTS_CATALOG) {
      expect(seenBarcodes.has(p.barcode), `Duplicate barcode: ${p.barcode}`).toBe(false);
      seenBarcodes.add(p.barcode);

      expect(seenSlugs.has(p.slug), `Duplicate product slug: ${p.slug}`).toBe(false);
      seenSlugs.add(p.slug);

      expect(p.imageUrl).toBeTruthy();
      expect(p.ingredients.length).toBeGreaterThanOrEqual(6);

      const matched = p.ingredients.filter((i) => Boolean(i.matchedIngredientId)).length;
      const ratio = matched / p.ingredients.length;
      expect(
        ratio,
        `Low KB coverage (${Math.round(ratio * 100)}%) for ${p.brand} ${p.name}`,
      ).toBeGreaterThanOrEqual(0.75);
    }

    const stats = getCosIngRegistryStats();
    expect(stats.total).toBeGreaterThanOrEqual(30000);

    const tinosorbHits = searchFullCosIngRegistry("methylene bis-benzotriazolyl");
    expect(tinosorbHits.length).toBeGreaterThanOrEqual(1);
    expect(tinosorbHits[0].ref).toBe("38987");
    expect(tinosorbHits[0].restriction).toContain("VI/23");
  });

  it("enriches rare INCI ingredients via server 30,080 EU CosIng fallback in runTwoPhaseAnalysisPipeline", async () => {
    const res = await runTwoPhaseAnalysisPipeline({
      productName: "CeraVe — PM Facial Moisturizing Lotion",
      applicationType: "leave_on",
      rawInciText:
        "Aqua, Glycerin, Niacinamide, Behentrimonium Methosulfate and Cetearyl Alcohol, Ceteareth-20 and Cetearyl Alcohol, Polyglyceryl-3 Diisostearate",
      profile: null,
      useAiExplanation: false,
    });

    expect(res.snapshot.missingData).toHaveLength(0);
    expect(res.snapshot.coverageRatio).toBe(1);
    const poly = res.snapshot.resolvedIngredients.find(
      (it) => it.rawName === "Polyglyceryl-3 Diisostearate",
    );
    expect(poly?.matchedIngredientId).toMatch(/^ing-cosing-/);
  });
});
