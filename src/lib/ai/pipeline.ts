import { PRODUCTS_CATALOG, PRODUCT_BY_BARCODE, PRODUCT_BY_ID } from "@/lib/data/products";
import {
  extractInciFromImageWithFallback,
  generateBoundedGeminiExplanation,
} from "@/lib/ai/provider";
import { sanitizeRawInciInput } from "@/lib/ai/sanitizers";
import { recordTelemetryEvent } from "@/lib/ops/telemetry";
import {
  evaluateCompatibility,
  type EvaluateCompatibilityInput,
} from "@/lib/rules/compatibility-engine";
import { generateUuidV7 } from "@/lib/storage/sync-engine";
import type { AnalysisSnapshot } from "@/types/domain";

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

  // Phase 1 (<200ms target): Deterministic Rule Engine
  const snapshot = evaluateCompatibility({
    ...input,
    productId: catalogMatch?.id ?? input.productId,
    formulaVersion: catalogMatch?.formulaVersion ?? input.formulaVersion,
    rawInciText: sanitized.sanitizedText,
  });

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
    const prod = PRODUCT_BY_BARCODE.get(input.barcode.trim());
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
        mode: "barcode_cache" as const,
      };
    }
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

  const ocrRes = await extractInciFromImageWithFallback({
    imageBase64: input.imageBase64,
    mimeType: input.mimeType,
    hintProductName: input.queryName,
  });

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
    applicationType: "leave_on" as const,
    productName: ocrRes.detectedProductName || "Sản phẩm quét từ ảnh",
    mode: ocrRes.mode,
  };
}
