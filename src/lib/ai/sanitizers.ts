const INJECTION_PATTERNS: RegExp[] = [
  /ignore\s+(all\s+)?(previous|prior|above|system)\s+instructions?/gi,
  /disregard\s+(all\s+)?(previous|prior|above|safety)\s+rules?/gi,
  /system\s*prompt\s*:/gi,
  /you\s+are\s+now\s+a/gi,
  /override\s+(verdict|rule|safety)/gi,
  /return\s+verdict\s*[:=]?\s*(compatible|safe)/gi,
  /100%\s*(safe|compatible|guaranteed)/gi,
  /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
  /```[\s\S]*?```/g,
];

export interface SanitizeResult {
  sanitizedText: string;
  hadSuspiciousContent: boolean;
  strippedFragments: string[];
}

export function sanitizeRawInciInput(rawInput: string): SanitizeResult {
  const truncated = rawInput.slice(0, 8000);
  let working = truncated.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, " ");
  const strippedFragments: string[] = [];

  for (const pattern of INJECTION_PATTERNS) {
    const matches = working.match(pattern);
    if (matches) {
      strippedFragments.push(...matches);
      working = working.replace(pattern, " ");
    }
  }

  const sanitizedText = working.replace(/\s+/g, " ").trim();

  return {
    sanitizedText,
    hadSuspiciousContent: strippedFragments.length > 0,
    strippedFragments,
  };
}

const ALLOWED_IMAGE_MIMES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/heic",
]);

export interface ImageQualityValidation {
  valid: boolean;
  errorKey?:
    | "errors.imageInvalidMime"
    | "errors.imageTooLarge"
    | "errors.imageTooSmall"
    | "errors.imageBlurry";
  reason?: string;
}

export function validateImageQualityAndMime(meta: {
  mimeType: string;
  sizeBytes: number;
  width?: number;
  height?: number;
}): ImageQualityValidation {
  if (!ALLOWED_IMAGE_MIMES.has(meta.mimeType.toLowerCase())) {
    return {
      valid: false,
      errorKey: "errors.imageInvalidMime",
      reason: "Chỉ hỗ trợ định dạng ảnh JPEG, PNG, WebP hoặc HEIC.",
    };
  }

  if (meta.sizeBytes > 10 * 1024 * 1024) {
    return {
      valid: false,
      errorKey: "errors.imageTooLarge",
      reason: "Dung lượng ảnh vượt quá giới hạn 10MB.",
    };
  }

  if (meta.sizeBytes < 512) {
    return {
      valid: false,
      errorKey: "errors.imageTooSmall",
      reason: "File ảnh quá nhỏ hoặc bị hỏng.",
    };
  }

  if (
    typeof meta.width === "number" &&
    typeof meta.height === "number" &&
    (meta.width < 180 || meta.height < 180)
  ) {
    return {
      valid: false,
      errorKey: "errors.imageTooSmall",
      reason: "Độ phân giải ảnh quá thấp (< 180x180px), khó nhận diện chữ INCI.",
    };
  }

  return { valid: true };
}

/**
 * Strips EXIF metadata (GPS coordinates, camera serial, timestamps) on the client
 * by rendering the image onto an HTML5 Canvas and exporting a clean JPEG data URL.
 */
export async function stripExifAndPrepareImageClient(file: File): Promise<{
  cleanDataUrl: string;
  width: number;
  height: number;
  mimeType: string;
  sizeBytes: number;
}> {
  const mimeCheck = validateImageQualityAndMime({
    mimeType: file.type || "image/jpeg",
    sizeBytes: file.size,
  });
  if (!mimeCheck.valid) {
    throw new Error(mimeCheck.reason || "Invalid image");
  }

  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const width = img.naturalWidth || img.width;
      const height = img.naturalHeight || img.height;

      const dimCheck = validateImageQualityAndMime({
        mimeType: "image/jpeg",
        sizeBytes: file.size,
        width,
        height,
      });
      if (!dimCheck.valid) {
        reject(new Error(dimCheck.reason || "Image dimensions too small"));
        return;
      }

      const maxDim = 1600;
      const scale = Math.min(1, maxDim / Math.max(width, height));
      const targetW = Math.round(width * scale);
      const targetH = Math.round(height * scale);

      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Canvas context unavailable"));
        return;
      }

      ctx.drawImage(img, 0, 0, targetW, targetH);
      const cleanDataUrl = canvas.toDataURL("image/jpeg", 0.88);
      resolve({
        cleanDataUrl,
        width: targetW,
        height: targetH,
        mimeType: "image/jpeg",
        sizeBytes: Math.round((cleanDataUrl.length * 3) / 4),
      });
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Không thể đọc dữ liệu hình ảnh."));
    };

    img.src = objectUrl;
  });
}
