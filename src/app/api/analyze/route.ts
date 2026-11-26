import { NextResponse } from "next/server";
import { z } from "zod";
import { runTwoPhaseAnalysisPipeline } from "@/lib/ai/pipeline";
import {
  checkSlidingWindowRateLimit,
  getIdempotentResponse,
  setIdempotentResponse,
} from "@/lib/ops/rate-limit";
import { ApplicationTypeSchema, SkinProfileSchema } from "@/types/domain";

const AnalyzeRequestSchema = z.object({
  productId: z.string().optional(),
  productName: z.string().min(1),
  brand: z.string().optional(),
  applicationType: ApplicationTypeSchema,
  rawInciText: z.string().min(1),
  formulaVersion: z.string().optional(),
  profile: SkinProfileSchema.nullable(),
});

export async function POST(request: Request) {
  const clientIp =
    request.headers.get("x-forwarded-for") || "local-client";
  const rate = checkSlidingWindowRateLimit(`analyze:${clientIp}`, 40, 60_000);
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
    const parsed = AnalyzeRequestSchema.parse(body);
    const result = await runTwoPhaseAnalysisPipeline(parsed);
    setIdempotentResponse(idempotencyKey, result);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      {
        error: "Invalid analyze request",
        detail: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 400 },
    );
  }
}
