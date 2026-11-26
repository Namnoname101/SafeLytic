import { describe, expect, it } from "vitest";
import { SAMPLE_PERSONAS } from "@/lib/data/personas";
import { evaluateRoutineConflicts } from "@/lib/rules/routine-conflict-engine";
import type { RoutineState } from "@/types/domain";

describe("SafeLytic Routine Conflict Checker", () => {
  it("recognizes Smart AM/PM Split (Morning Vitamin C + Evening Retinol) without false-positive conflict", () => {
    const routine: RoutineState = {
      id: "routine-smart-split",
      morning: [
        {
          id: "am-vitc",
          period: "morning",
          stepOrder: 1,
          category: "serum",
          productId: "prod-melano-cc-vitamin-c-essence",
          applicationType: "leave_on",
          frequency: "daily",
          daysOfWeek: [0, 1, 2, 3, 4, 5, 6],
          completedDates: [],
        },
      ],
      evening: [
        {
          id: "pm-retinol",
          period: "evening",
          stepOrder: 1,
          category: "treatment",
          productId: "prod-obagi-retinol-05",
          applicationType: "leave_on",
          frequency: "weekly_2_3",
          daysOfWeek: [1, 3, 5],
          completedDates: [],
        },
      ],
      updatedAt: "2026-11-26T00:00:00.000Z",
      syncStatus: "local_only",
    };

    const conflicts = evaluateRoutineConflicts(
      routine,
      SAMPLE_PERSONAS[0].profile,
    );

    expect(
      conflicts.some((c) => c.type === "same_session_layering"),
    ).toBe(false);
    expect(
      conflicts.some(
        (c) =>
          c.type === "smart_split" &&
          c.id === "smart-split-am-vitc-pm-retinoid",
      ),
    ).toBe(true);
  });

  it("flags high-severity conflict when Retinol and BHA or Benzoyl Peroxide are layered in the same evening session", () => {
    const routine: RoutineState = {
      id: "routine-pm-conflict",
      morning: [],
      evening: [
        {
          id: "pm-bha",
          period: "evening",
          stepOrder: 1,
          category: "treatment",
          productId: "prod-paulas-choice-2-bha",
          applicationType: "leave_on",
          frequency: "daily",
          daysOfWeek: [0, 1, 2, 3, 4, 5, 6],
          completedDates: [],
        },
        {
          id: "pm-retinol",
          period: "evening",
          stepOrder: 2,
          category: "treatment",
          productId: "prod-obagi-retinol-05",
          applicationType: "leave_on",
          frequency: "daily",
          daysOfWeek: [0, 1, 2, 3, 4, 5, 6],
          completedDates: [],
        },
        {
          id: "pm-bpo",
          period: "evening",
          stepOrder: 3,
          category: "treatment",
          productId: "prod-galderma-benzac-ac-5",
          applicationType: "leave_on",
          frequency: "daily",
          daysOfWeek: [0, 1, 2, 3, 4, 5, 6],
          completedDates: [],
        },
      ],
      updatedAt: "2026-11-26T00:00:00.000Z",
      syncStatus: "local_only",
    };

    const conflicts = evaluateRoutineConflicts(
      routine,
      SAMPLE_PERSONAS[0].profile,
    );

    expect(
      conflicts.some(
        (c) => c.type === "same_session_layering" && c.severity === "high",
      ),
    ).toBe(true);
  });

  it("detects active group duplication when two BHA leave-on products are used in the same session", () => {
    const routine: RoutineState = {
      id: "routine-dup-bha",
      morning: [],
      evening: [
        {
          id: "pm-toner-bha",
          period: "evening",
          stepOrder: 1,
          category: "toner",
          productId: "prod-somebymi-aha-bha-pha-toner",
          applicationType: "leave_on",
          frequency: "daily",
          daysOfWeek: [0, 1, 2, 3, 4, 5, 6],
          completedDates: [],
        },
        {
          id: "pm-liquid-bha",
          period: "evening",
          stepOrder: 2,
          category: "treatment",
          productId: "prod-paulas-choice-2-bha",
          applicationType: "leave_on",
          frequency: "daily",
          daysOfWeek: [0, 1, 2, 3, 4, 5, 6],
          completedDates: [],
        },
      ],
      updatedAt: "2026-11-26T00:00:00.000Z",
      syncStatus: "local_only",
    };

    const conflicts = evaluateRoutineConflicts(
      routine,
      SAMPLE_PERSONAS[0].profile,
    );

    expect(conflicts.some((c) => c.type === "active_duplication")).toBe(true);
  });
});
