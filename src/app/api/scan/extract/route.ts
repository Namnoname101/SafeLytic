import { NextResponse } from "next/server";
import { z } from "zod";
import { extractOrLookupProductPipeline } from "@/lib/ai/pipeline";
import {
  checkSlidingWindowRateLimit,
  getIdempotentResponse,
  setIdempotentResponse,
} from "@/lib/ops/rate-limit";

const ExtractRequestSchema = z.object({
  barcode: z.string().optional(),
  productId: z.string().optional(),
  queryName: z.string().optional(),
  rawInciText: z.string().optional(),
  imageBase64: z.string().optional(),
  mimeType: z.string().optional(),
});

export async function POST(request: Request) {
  const clientIp =
    request.headers.get("x-forwarded-for") || "local-client";
  const rate = checkSlidingWindowRateLimit(`extract:${clientIp}`, 30, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Rate limit exceeded", retryAfterMs: rate.retryAfterMs },
      { status: 429 },
    );
  }

  const idempotencyKey = request.headers.get("x-idempotency-key");
  const cached = getIdempotentResponse(idempotencyKey);
  if (cached) {
    return NextResponse.json(cached);
  }

  try {
    const body = await request.json();
    const parsed = ExtractRequestSchema.parse(body);
    const result = await extractOrLookupProductPipeline(parsed);
    setIdempotentResponse(idempotencyKey, result);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      {
        error: "Invalid extract request",
        detail: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 400 },
    );
  }
}
