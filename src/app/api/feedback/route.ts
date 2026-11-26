import { NextResponse } from "next/server";
import { z } from "zod";
import { generateUuidV7 } from "@/lib/storage/sync-engine";

const FeedbackRequestSchema = z.object({
  targetType: z.enum(["analysis", "product", "ingredient"]),
  targetId: z.string().min(1),
  targetLabel: z.string().min(1),
  issueType: z.enum(["wrong_inci", "wrong_verdict", "reformulated", "other"]),
  note: z.string().min(3).max(1000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = FeedbackRequestSchema.parse(body);
    const now = new Date().toISOString();

    return NextResponse.json({
      report: {
        ...parsed,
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
        error: "Invalid feedback report",
        detail: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 400 },
    );
  }
}
