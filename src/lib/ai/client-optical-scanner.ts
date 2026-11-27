export interface OcrClassificationResult {
  kind: "inci_label" | "front_product" | "barcode_only" | "unreadable";
  extractedInciText: string | null;
  productSearchQuery: string | null;
  detectedBarcode: string | null;
}

const COSMETIC_INCI_CUES = [
  "aqua",
  "water",
  "glycerin",
  "butylene glycol",
  "propanediol",
  "niacinamide",
  "panthenol",
  "dimethicone",
  "phenoxyethanol",
  "tocopherol",
  "sodium hyaluronate",
  "cetearyl alcohol",
  "cetyl alcohol",
  "salicylic acid",
  "glycolic acid",
  "ethylhexylglycerin",
  "carbomer",
  "xanthan gum",
  "allantoin",
  "parfum",
  "fragrance",
  "citric acid",
  "disodium edta",
];

function extractNumericBarcodeFromText(rawText: string): string | null {
  const matches = rawText.match(/\b\d[\d\s-]{6,17}\d\b/g) ?? [];
  for (const m of matches) {
    const digits = m.replace(/\D/g, "");
    if (
      digits.length === 8 ||
      digits.length === 12 ||
      digits.length === 13 ||
      digits.length === 14
    ) {
      return digits;
    }
  }
  return null;
}

export function classifyOcrText(rawText: string): OcrClassificationResult {
  const trimmed = rawText.trim();
  const detectedBarcode = extractNumericBarcodeFromText(trimmed);

  if (trimmed.length < 4) {
    return {
      kind: detectedBarcode ? "barcode_only" : "unreadable",
      extractedInciText: null,
      productSearchQuery: null,
      detectedBarcode,
    };
  }

  // 1. Check explicit INCI section cue ("Ingredients:" / "Active Ingredients:" / "Thành phần:")
  const ingMarkerMatch = trimmed.match(
    /(?:active\s+ingredients?|ingredients?|ingr[eé]dients|thành\s*phần)\s*[:\-]?\s*/i,
  );
  if (ingMarkerMatch && ingMarkerMatch.index !== undefined) {
    const afterMarker = trimmed
      .slice(ingMarkerMatch.index + ingMarkerMatch[0].length)
      .replace(/[\r\n]+/g, ", ")
      .replace(/\s+/g, " ")
      .trim();

    if (afterMarker.length >= 16 && afterMarker.includes(",")) {
      return {
        kind: "inci_label",
        extractedInciText: afterMarker,
        productSearchQuery: null,
        detectedBarcode,
      };
    }
  }

  // 2. Check implicit comma/bullet INCI structure + cosmetic keyword hits
  const flattened = trimmed.replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim();
  const lower = flattened.toLowerCase();
  const commaTokens = flattened
    .split(/[,•·]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);
  const cueHits = COSMETIC_INCI_CUES.filter((cue) => lower.includes(cue)).length;

  if (commaTokens.length >= 4 && cueHits >= 2) {
    return {
      kind: "inci_label",
      extractedInciText: flattened,
      productSearchQuery: null,
      detectedBarcode,
    };
  }

  // 3. Extract front-of-pack product name & brand query from legible words
  const words = trimmed
    .replace(/[\r\n]+/g, " ")
    .split(/\s+/)
    .map((w) => w.replace(/^[^a-zA-Z0-9À-ỹ+]+|[^a-zA-Z0-9À-ỹ+]+$/g, ""))
    .filter((w) => {
      if (w.length < 2) return false;
      if (/^\d+(ml|g|oz|fl|pcs|%)$/i.test(w)) return false;
      if (/^\d{8,14}$/.test(w)) return false;
      return /[a-zA-ZÀ-ỹ]/.test(w);
    });

  const uniqueOrdered: string[] = [];
  for (const w of words) {
    if (!uniqueOrdered.includes(w)) {
      uniqueOrdered.push(w);
    }
    if (uniqueOrdered.length >= 6) break;
  }

  const productSearchQuery = uniqueOrdered.join(" ").trim();
  if (productSearchQuery.length >= 4) {
    return {
      kind: "front_product",
      extractedInciText: null,
      productSearchQuery,
      detectedBarcode,
    };
  }

  return {
    kind: detectedBarcode ? "barcode_only" : "unreadable",
    extractedInciText: null,
    productSearchQuery: null,
    detectedBarcode,
  };
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Không thể tải ảnh để giải mã."));
    img.src = src;
  });
}

function renderRotatedCanvas(
  img: HTMLImageElement,
  rotate90: boolean,
  scale = 1,
): HTMLCanvasElement {
  const maxDim = 1400;
  const baseScale = Math.min(
    scale,
    maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1),
  );
  const w = Math.max(1, Math.round(img.naturalWidth * baseScale));
  const h = Math.max(1, Math.round(img.naturalHeight * baseScale));

  const canvas = document.createElement("canvas");
  canvas.width = rotate90 ? h : w;
  canvas.height = rotate90 ? w : h;

  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (rotate90) {
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(Math.PI / 2);
    ctx.drawImage(img, -w / 2, -h / 2, w, h);
  } else {
    ctx.drawImage(img, 0, 0, w, h);
  }

  return canvas;
}

interface NativeBarcodeDetectorCtor {
  new (options?: { formats?: string[] }): {
    detect(source: HTMLCanvasElement): Promise<Array<{ rawValue?: string }>>;
  };
}

export async function decodeBarcodeFromDataUrl(
  dataUrl: string,
): Promise<string | null> {
  if (typeof window === "undefined") return null;

  try {
    const img = await loadImageElement(dataUrl);
    const canvases = [
      renderRotatedCanvas(img, false, 1),
      renderRotatedCanvas(img, true, 1),
      renderRotatedCanvas(img, false, 1.5),
    ];

    // 1. Try native BarcodeDetector first when available (Chromium / Android)
    const detectorCtor = (
      window as unknown as { BarcodeDetector?: NativeBarcodeDetectorCtor }
    ).BarcodeDetector;
    if (detectorCtor) {
      const detector = new detectorCtor({
        formats: ["ean_13", "ean_8", "upc_a", "upc_e", "code_128", "qr_code"],
      });
      for (const canvas of canvases) {
        try {
          const hits = await detector.detect(canvas);
          for (const hit of hits) {
            const digits = (hit.rawValue ?? "").replace(/\D/g, "");
            if (digits.length >= 8 && digits.length <= 14) {
              return digits;
            }
          }
        } catch {
          // Continue to ZXing fallback
        }
      }
    }

    // 2. Fallback to @zxing/library pure JS decoder (works across Safari/Firefox/headless)
    const {
      BarcodeFormat,
      BinaryBitmap,
      DecodeHintType,
      HTMLCanvasElementLuminanceSource,
      HybridBinarizer,
      MultiFormatReader,
    } = await import("@zxing/library");

    const hints = new Map<unknown, unknown>();
    hints.set(DecodeHintType.TRY_HARDER, true);
    hints.set(DecodeHintType.POSSIBLE_FORMATS, [
      BarcodeFormat.EAN_13,
      BarcodeFormat.EAN_8,
      BarcodeFormat.UPC_A,
      BarcodeFormat.UPC_E,
      BarcodeFormat.CODE_128,
      BarcodeFormat.QR_CODE,
    ]);

    const reader = new MultiFormatReader();
    reader.setHints(hints as Map<never, unknown>);

    for (const canvas of canvases) {
      try {
        const source = new HTMLCanvasElementLuminanceSource(canvas);
        const bitmap = new BinaryBitmap(new HybridBinarizer(source));
        const res = reader.decodeWithState(bitmap);
        const digits = (res.getText() ?? "").replace(/\D/g, "");
        if (digits.length >= 8 && digits.length <= 14) {
          return digits;
        }
      } catch {
        // Not found in this orientation
      }
    }
  } catch {
    return null;
  }

  return null;
}

export async function runClientOcrOnDataUrl(
  dataUrl: string,
  timeoutMs = 20_000,
): Promise<OcrClassificationResult & { rawText: string }> {
  const { createWorker } = await import("tesseract.js");
  let terminateWorker: (() => Promise<unknown>) | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;

  try {
    const ocrTask = (async () => {
      const w = await createWorker("eng");
      terminateWorker = () => w.terminate();
      const result = await w.recognize(dataUrl);
      const rawText = result.data?.text ?? "";
      const classified = classifyOcrText(rawText);
      return {
        ...classified,
        rawText,
      };
    })();

    return await Promise.race([
      ocrTask,
      new Promise<never>((_, reject) => {
        timer = setTimeout(
          () => reject(new Error("OCR cục bộ quá thời gian chờ.")),
          timeoutMs,
        );
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
    if (terminateWorker) {
      await Promise.resolve((terminateWorker as () => Promise<unknown>)()).catch(
        () => {},
      );
    }
  }
}
