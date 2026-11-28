import { describe, expect, it } from "vitest";
import {
  countRoutineSteps,
  getGettingStartedProgress,
} from "@/lib/guide/getting-started";
import type { RoutinePeriod, RoutineState, RoutineStep } from "@/types/domain";

const nothingDone = { hasProfile: false, analysesCount: 0, routineStepCount: 0 };

function buildStep(period: RoutinePeriod, stepOrder: number): RoutineStep {
  return {
    id: `${period}-${stepOrder}`,
    period,
    stepOrder,
    category: "serum",
    applicationType: "leave_on",
    frequency: "daily",
    daysOfWeek: [],
    completedDates: [],
  };
}

function buildRoutine(morning: RoutineStep[], evening: RoutineStep[]): RoutineState {
  return {
    id: "routine",
    morning,
    evening,
    updatedAt: "2026-11-28T00:00:00.000Z",
    syncStatus: "local_only",
  };
}

describe("getGettingStartedProgress", () => {
  it("starts with survey as the next step", () => {
    const progress = getGettingStartedProgress(nothingDone);

    expect(progress.doneCount).toBe(0);
    expect(progress.total).toBe(3);
    expect(progress.nextStep?.id).toBe("survey");
    expect(progress.isComplete).toBe(false);
    expect(progress.steps.map((step) => step.href)).toEqual([
      "/onboarding",
      "/scan",
      "/routine",
    ]);
  });

  it("points to scan after the survey", () => {
    const progress = getGettingStartedProgress({ ...nothingDone, hasProfile: true });

    expect(progress.doneCount).toBe(1);
    expect(progress.nextStep?.id).toBe("scan");
  });

  it("still points to survey when someone scanned first", () => {
    const progress = getGettingStartedProgress({ ...nothingDone, analysesCount: 2 });

    expect(progress.doneCount).toBe(1);
    expect(progress.nextStep?.id).toBe("survey");
  });

  it("is complete when all three are done", () => {
    const progress = getGettingStartedProgress({
      hasProfile: true,
      analysesCount: 1,
      routineStepCount: 1,
    });

    expect(progress.isComplete).toBe(true);
    expect(progress.nextStep).toBeUndefined();
  });
});

describe("countRoutineSteps", () => {
  it("counts no routine steps before the routine loads", () => {
    expect(countRoutineSteps(null)).toBe(0);
  });

  it("counts evening-only routines", () => {
    const routine = buildRoutine([], [buildStep("evening", 1), buildStep("evening", 2)]);

    expect(countRoutineSteps(routine)).toBe(2);
  });

  it("counts morning and evening steps together", () => {
    const routine = buildRoutine([buildStep("morning", 1)], [buildStep("evening", 1)]);

    expect(countRoutineSteps(routine)).toBe(2);
  });
});
