import { NextResponse } from "next/server";
import { z } from "zod";
import { evaluateRoutineConflicts } from "@/lib/rules/routine-conflict-engine";
import { RoutineStateSchema, SkinProfileSchema } from "@/types/domain";

const RoutineCheckRequestSchema = z.object({
  routine: RoutineStateSchema,
  profile: SkinProfileSchema.nullable(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = RoutineCheckRequestSchema.parse(body);
    const conflicts = evaluateRoutineConflicts(parsed.routine, parsed.profile);
    return NextResponse.json({ conflicts });
  } catch (err) {
    return NextResponse.json(
      {
        error: "Invalid routine check payload",
        detail: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 400 },
    );
  }
}
