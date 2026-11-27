import { NextResponse } from "next/server";
import { z } from "zod";
import { sanitizeRawInciInput } from "@/lib/ai/sanitizers";
import { checkSlidingWindowRateLimit } from "@/lib/ops/rate-limit";
import { generateUuidV7 } from "@/lib/storage/sync-engine";
import {
  ApplicationTypeSchema,
  ProductCategorySchema,
} from "@/types/domain";

const CreateSubmissionSchema = z.object({
  barcode: z.string().max(32).default(""),
  productName: z.string().min(2).max(200),
  brand: z.string().min(1).max(120),
  category: ProductCategorySchema,
  applicationType: ApplicationTypeSchema,
  rawInciText: z.string().min(3).max(8000),
  imageUrl: z.string().max(1000).optional(),
  sourceType: z.enum([
    "ocr_user",
    "open_beauty_facts",
    "manual_paste",
    "bulk_import",
  ]),
  attribution: z.string().min(2).max(200),
});

export async function POST(request: Request) {
  const clientIp =
    request.headers.get("x-forwarded-for") || "local-client";
  const rate = checkSlidingWindowRateLimit(`submission:${clientIp}`, 20, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Rate limit exceeded", retryAfterMs: rate.retryAfterMs },
      { status: 429 },
    );
  }

  try {
    const body = await request.json();
    const parsed = CreateSubmissionSchema.parse(body);
    const sanitized = sanitizeRawInciInput(parsed.rawInciText);
    const now = new Date().toISOString();

    return NextResponse.json({
      submission: {
        ...parsed,
        rawInciText: sanitized.sanitizedText,
        id: generateUuidV7(),
        status: "pending",
        createdAt: now,
        updatedAt: now,
        syncStatus: "pending_push",
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: "Invalid product submission",
        detail: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 400 },
    );
  }
}
