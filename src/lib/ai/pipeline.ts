import { lookupExactCosIngByInci } from "@/lib/data/cosing-registry-server";
import {
  PRODUCTS_CATALOG,
  PRODUCT_BY_BARCODE,
  PRODUCT_BY_ID,
} from "@/lib/data/products";
import {
  extractInciFromImageWithFallback,
  generateBoundedGeminiExplanation,
} from "@/lib/ai/provider";
import { sanitizeRawInciInput } from "@/lib/ai/sanitizers";
import {
  lookupOpenBeautyFactsByBarcode,
  searchOpenBeautyFactsByName,
} from "@/lib/external/open-beauty-facts";
import { recordTelemetryEvent } from "@/lib/ops/telemetry";
import {
  buildDeterministicTemplateExplanation,
  determinePositionBand,
  evaluateCompatibility,
  type EvaluateCompatibilityInput,
} from "@/lib/rules/compatibility-engine";
import { generateUuidV7 } from "@/lib/storage/sync-engine";
import type { AnalysisSnapshot, SkinProfile, Verdict } from "@/types/domain";

function enrichSnapshotWithServerCosIng(
  snapshot: AnalysisSnapshot,
  profile: SkinProfile | null,
): void {
  if (snapshot.missingData.length === 0) return;

  const remainingMissing: string[] = [];

  for (const item of snapshot.resolvedIngredients) {
    if (item.matchedIngredientId !== null) continue;

    const hit = lookupExactCosIngByInci(item.rawName);
    if (!hit) {
      if (item.section !== "may_contain") {
        remainingMissing.push(item.rawName);
      }
      continue;
    }

    item.matchedIngredientId = `ing-cosing-${hit.ref}`;
    item.matchTier = "exact";

    const upperRestr = hit.restriction.toUpperCase();
    const posBand = determinePositionBand(
      item.position,
      snapshot.resolvedIngredients,
    );

    if (upperRestr.includes("II/")) {
      snapshot.findings.push({
        id: `find-cosing-ban-${item.position}`,
        ingredientId: item.matchedIngredientId,
        rawName: hit.inciName,
        severity: "avoid",
        reasonCode: "COSING_ANNEX_II_PROHIBITED",
        title: `${hit.inciName} thuộc Phụ lục II cấm lưu hành (EU CosIng)`,
        explanation: `Thành phần "${hit.inciName}" ở vị trí #${item.position} được ghi nhận trong Phụ lục ${hit.restriction} của Ủy ban Châu Âu (EU CosIng Ref #${hit.ref}).`,
        position: item.position,
        positionBand: posBand,
        section: item.section,
        attenuatedByRinseOff: false,
        ruleId: "RULE_COSING_ANNEX_II",
        citations: [
          {
            source: "CosIng",
            reference: `EU CosIng Ref #${hit.ref} (${hit.restriction})`,
            summary: hit.description || hit.functions || "Prohibited list entry",
            url: hit.cosingUrl,
          },
        ],
      });
    } else if (
      profile?.sensitivityLevel === "high" &&
      snapshot.applicationType === "leave_on" &&
      (upperRestr.includes("III/") ||
        upperRestr.includes("V/") ||
        hit.functions.toUpperCase().includes("PERFUMING"))
    ) {
      snapshot.findings.push({
        id: `find-cosing-restr-${item.position}`,
        ingredientId: item.matchedIngredientId,
        rawName: hit.inciName,
        severity: "caution",
        reasonCode: "COSING_ANNEX_SENSITIVE_CAUTION",
        title: `${hit.inciName} cần lưu ý trên nền da nhạy cảm (EU CosIng)`,
        explanation: `Tra cứu 30.080 mục EU CosIng (Ref #${hit.ref}) ghi nhận chức năng ${hit.functions || "điều hòa"}${hit.restriction ? ` với giới hạn Phụ lục ${hit.restriction}` : ""}.`,
        position: item.position,
        positionBand: posBand,
        section: item.section,
        attenuatedByRinseOff: false,
        ruleId: "RULE_COSING_SENSITIVE_RESTRICTION",
        citations: [
          {
            source: "CosIng",
            reference: hit.restriction
              ? `EU CosIng Ref #${hit.ref} (${hit.restriction})`
              : `EU CosIng Ref #${hit.ref}`,
            summary: hit.description || hit.functions || "CosIng regulatory entry",
            url: hit.cosingUrl,
          },
        ],
      });
    }
  }

  snapshot.missingData = remainingMissing;

  const mainItems = snapshot.resolvedIngredients.filter(
    (it) => it.section !== "may_contain",
  );
  const resolvedMain = mainItems.filter(
    (it) => it.matchedIngredientId !== null,
  ).length;
  snapshot.coverageRatio =
    mainItems.length > 0
      ? Number((resolvedMain / mainItems.length).toFixed(4))
      : snapshot.coverageRatio;

  const hasAvoid = snapshot.findings.some((f) => f.severity === "avoid");
  const hasCaution = snapshot.findings.some((f) => f.severity === "caution");
  let verdict: Verdict;
  if (hasAvoid) {
    verdict = "avoid";
  } else if (
    snapshot.resolvedIngredients.length === 0 ||
    snapshot.coverageRatio < 0.5
  ) {
    verdict = "unknown";
  } else if (hasCaution) {
    verdict = "caution";
  } else {
    verdict = "compatible";
  }
  snapshot.verdict = verdict;

  if (snapshot.resolvedIngredients.length >= 3 && snapshot.coverageRatio >= 0.8) {
    snapshot.confidence = "high";
  } else if (
    snapshot.resolvedIngredients.length >= 1 &&
    snapshot.coverageRatio >= 0.5
  ) {
    snapshot.confidence = "medium";
  } else {
    snapshot.confidence = "low";
  }

  snapshot.aiExplanation = buildDeterministicTemplateExplanation(
    snapshot.productName,
    snapshot.verdict,
    snapshot.applicationType,
    snapshot.findings,
    snapshot.missingData,
    snapshot.coverageRatio,
    profile,
  );
}

export async function runTwoPhaseAnalysisPipeline(
  input: EvaluateCompatibilityInput & {
    useAiExplanation?: boolean;
  },
): Promise<{
  snapshot: AnalysisSnapshot;
  phase1LatencyMs: number;
  totalLatencyMs: number;
  cacheHit: boolean;
}> {
  const startMs = Date.now();
  const requestId = generateUuidV7();

  const sanitized = sanitizeRawInciInput(input.rawInciText);
  const catalogMatch = input.productId
    ? PRODUCT_BY_ID.get(input.productId)
    : PRODUCTS_CATALOG.find(
        (p) =>
          p.name.toLowerCase() === input.productName.toLowerCase().trim(),
      );

  // Phase 1 (<200ms target): Deterministic Rule Engine + 30,080 EU CosIng server fallback
  const snapshot = evaluateCompatibility({
    ...input,
    productId: catalogMatch?.id ?? input.productId,
    formulaVersion: catalogMatch?.formulaVersion ?? input.formulaVersion,
    rawInciText: sanitized.sanitizedText,
  });
  enrichSnapshotWithServerCosIng(snapshot, input.profile);

  const phase1LatencyMs = Math.max(1, Date.now() - startMs);

  // Phase 2: Bounded Gemini AI Explanation (or deterministic template fallback)
  if (input.useAiExplanation !== false) {
    const aiRes = await generateBoundedGeminiExplanation(
      snapshot,
      input.profile,
    );
    snapshot.aiExplanation = aiRes.explanation;
    snapshot.explanationMode = aiRes.mode;
  }

  const totalLatencyMs = Math.max(1, Date.now() - startMs);

  recordTelemetryEvent({
    requestId,
    event: "analysis.evaluate",
    latencyMs: totalLatencyMs,
    cacheHit: Boolean(catalogMatch),
    explanationMode: snapshot.explanationMode,
    unknownIngredientCount: snapshot.missingData.length,
    unknownIngredients: snapshot.missingData,
    verdict: snapshot.verdict,
  });

  return {
    snapshot,
    phase1LatencyMs,
    totalLatencyMs,
    cacheHit: Boolean(catalogMatch),
  };
}

async function lookupProductByName(
  queryName: string,
  requestId: string,
  startMs: number,
) {
  const cleanQ = queryName.trim().toLowerCase();
  const tokens = cleanQ.split(/\s+/).filter((t) => t.length >= 2);
  const variantQualifiers = ["pm", "am", "spf", "bha", "aha", "b5", "uv", "gel"];
  const requiredVariants = variantQualifiers.filter((v) =>
    new RegExp(`\\b${v}\\b`, "i").test(cleanQ),
  );

  let bestLocal = null;
  let bestScore = 0;
  for (const p of PRODUCTS_CATALOG) {
    const hay = `${p.brand} ${p.name}`.toLowerCase();
    const missingRequiredVariant = requiredVariants.some(
      (v) => !new RegExp(`\\b${v}\\b`, "i").test(hay),
    );
    if (missingRequiredVariant) continue;

    let score = 0;
    for (const tok of tokens) {
      if (new RegExp(`\\b${tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(hay)) {
        score += 2;
      } else if (hay.includes(tok)) {
        score += 1;
      }
    }
    if (hay.includes(cleanQ)) score += 4;
    const minThreshold = Math.max(4, Math.ceil(tokens.length * 1.4));
    if (score > bestScore && score >= minThreshold) {
      bestScore = score;
      bestLocal = p;
    }
  }

  if (bestLocal) {
    recordTelemetryEvent({
      requestId,
      event: "scan.extract",
      latencyMs: Math.max(1, Date.now() - startMs),
      cacheHit: true,
    });
    return {
      cacheHit: true,
      product: bestLocal,
      extractedInciText: bestLocal.rawInciText,
      applicationType: bestLocal.applicationType,
      productName: `${bestLocal.brand} — ${bestLocal.name}`,
      brand: bestLocal.brand,
      category: bestLocal.category,
      imageUrl: bestLocal.imageUrl,
      attribution: bestLocal.dataSource,
      mode: "product_name_cache" as const,
    };
  }

  const obfMatches = await searchOpenBeautyFactsByName(queryName, {
    limit: 5,
  });
  const firstWithInci = obfMatches.find((m) => m.hasIngredients) ?? obfMatches[0];
  if (firstWithInci) {
    recordTelemetryEvent({
      requestId,
      event: "scan.extract",
      latencyMs: Math.max(1, Date.now() - startMs),
      cacheHit: false,
    });
    return {
      cacheHit: false,
      product: null,
      barcode: firstWithInci.barcode,
      extractedInciText: firstWithInci.rawInciText,
      applicationType: firstWithInci.applicationType,
      productName: firstWithInci.productName,
      brand: firstWithInci.brand,
      category: firstWithInci.category,
      imageUrl: firstWithInci.imageUrl,
      attribution: firstWithInci.attribution,
      hasIngredients: firstWithInci.hasIngredients,
      mode: firstWithInci.hasIngredients
        ? ("open_beauty_facts" as const)
        : ("open_beauty_facts_partial" as const),
    };
  }

  return {
    cacheHit: false,
    product: null,
    extractedInciText: "",
    applicationType: "leave_on" as const,
    productName: queryName,
    mode: "product_not_found" as const,
  };
}

export async function extractOrLookupProductPipeline(input: {
  barcode?: string;
  productId?: string;
  queryName?: string;
  rawInciText?: string;
  imageBase64?: string;
  mimeType?: string;
}) {
  const startMs = Date.now();
  const requestId = generateUuidV7();

  if (input.productId) {
    const prod = PRODUCT_BY_ID.get(input.productId);
    if (prod) {
      recordTelemetryEvent({
        requestId,
        event: "scan.extract",
        latencyMs: Math.max(1, Date.now() - startMs),
        cacheHit: true,
      });
      return {
        cacheHit: true,
        product: prod,
        extractedInciText: prod.rawInciText,
        applicationType: prod.applicationType,
        productName: `${prod.brand} — ${prod.name}`,
        mode: "catalog_cache" as const,
      };
    }
  }

  if (input.barcode) {
    const cleanBarcode = input.barcode.trim();
    const prod = PRODUCT_BY_BARCODE.get(cleanBarcode);
    if (prod) {
      recordTelemetryEvent({
        requestId,
        event: "scan.extract",
        latencyMs: Math.max(1, Date.now() - startMs),
        cacheHit: true,
      });
      return {
        cacheHit: true,
        product: prod,
        extractedInciText: prod.rawInciText,
        applicationType: prod.applicationType,
        productName: `${prod.brand} — ${prod.name}`,
        brand: prod.brand,
        category: prod.category,
        attribution: prod.dataSource,
        mode: "barcode_cache" as const,
      };
    }

    const obfHit = await lookupOpenBeautyFactsByBarcode(cleanBarcode);
    if (obfHit.found) {
      recordTelemetryEvent({
        requestId,
        event: "scan.extract",
        latencyMs: Math.max(1, Date.now() - startMs),
        cacheHit: false,
      });
      return {
        cacheHit: false,
        product: null,
        extractedInciText: obfHit.rawInciText,
        applicationType: obfHit.applicationType,
        productName: obfHit.productName,
        brand: obfHit.brand,
        category: obfHit.category,
        imageUrl: obfHit.imageUrl,
        attribution: obfHit.attribution,
        sourceUrl: obfHit.sourceUrl,
        hasIngredients: obfHit.hasIngredients,
        mode: obfHit.hasIngredients
          ? ("open_beauty_facts" as const)
          : ("open_beauty_facts_partial" as const),
      };
    }

    recordTelemetryEvent({
      requestId,
      event: "scan.extract",
      latencyMs: Math.max(1, Date.now() - startMs),
      cacheHit: false,
    });
    return {
      cacheHit: false,
      product: null,
      extractedInciText: "",
      applicationType: "leave_on" as const,
      productName: "",
      brand: "",
      category: "serum" as const,
      attribution: "",
      hasIngredients: false,
      mode: "barcode_not_found" as const,
    };
  }

  if (input.rawInciText) {
    const sanitized = sanitizeRawInciInput(input.rawInciText);
    recordTelemetryEvent({
      requestId,
      event: "scan.extract",
      latencyMs: Math.max(1, Date.now() - startMs),
      cacheHit: false,
    });
    return {
      cacheHit: false,
      product: null,
      extractedInciText: sanitized.sanitizedText,
      applicationType: "leave_on" as const,
      productName: input.queryName || "Sản phẩm dán bảng thành phần",
      mode: "manual_paste" as const,
    };
  }

  if (input.queryName && !input.imageBase64) {
    return lookupProductByName(input.queryName, requestId, startMs);
  }

  const ocrRes = await extractInciFromImageWithFallback({
    imageBase64: input.imageBase64,
    mimeType: input.mimeType,
    hintProductName: input.queryName,
  });

  // If Gemini Vision read a barcode number on packaging, chain barcode lookup
  if (ocrRes.detectedBarcode) {
    const prod = PRODUCT_BY_BARCODE.get(ocrRes.detectedBarcode);
    if (prod) {
      return {
        cacheHit: true,
        product: prod,
        barcode: prod.barcode,
        extractedInciText: prod.rawInciText,
        applicationType: prod.applicationType,
        productName: `${prod.brand} — ${prod.name}`,
        brand: prod.brand,
        category: prod.category,
        imageUrl: prod.imageUrl,
        attribution: prod.dataSource,
        mode: "barcode_cache" as const,
      };
    }
    const obfHit = await lookupOpenBeautyFactsByBarcode(ocrRes.detectedBarcode);
    if (obfHit.found && obfHit.hasIngredients) {
      return {
        cacheHit: false,
        product: null,
        barcode: obfHit.barcode,
        extractedInciText: obfHit.rawInciText,
        applicationType: obfHit.applicationType,
        productName: obfHit.productName,
        brand: obfHit.brand,
        category: obfHit.category,
        imageUrl: obfHit.imageUrl,
        attribution: obfHit.attribution,
        mode: "open_beauty_facts" as const,
      };
    }
  }

  // If Gemini Vision recognized a front-of-pack product name/brand (or minimal INCI teaser), resolve full formula from catalog or OBF
  if (
    ocrRes.mode === "gemini_vision" &&
    (ocrRes.imageKind === "front_product" ||
      ocrRes.extractedInciText.length < 25) &&
    (ocrRes.detectedBrand || ocrRes.detectedProductName)
  ) {
    const combinedName = [ocrRes.detectedBrand, ocrRes.detectedProductName]
      .filter(Boolean)
      .join(" ");
    const nameMatch = await lookupProductByName(combinedName, requestId, startMs);
    if (nameMatch.extractedInciText.length >= 10) {
      return nameMatch;
    }
  }

  recordTelemetryEvent({
    requestId,
    event: "scan.extract",
    latencyMs: Math.max(1, Date.now() - startMs),
    cacheHit: false,
  });

  return {
    cacheHit: false,
    product: null,
    extractedInciText: ocrRes.extractedInciText,
    applicationType: ocrRes.applicationType ?? ("leave_on" as const),
    productName:
      ocrRes.detectedProductName || "Sản phẩm quét từ ảnh bao bì",
    brand: ocrRes.detectedBrand,
    detectedBarcode: ocrRes.detectedBarcode,
    mode: ocrRes.mode,
  };
}
