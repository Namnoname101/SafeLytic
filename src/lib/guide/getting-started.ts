import type { RoutineState } from "@/types/domain";

export type GettingStartedStepId = "survey" | "scan" | "routine";

export interface GettingStartedStep {
  id: GettingStartedStepId;
  href: "/onboarding" | "/scan" | "/routine";
  done: boolean;
}

export interface GettingStartedProgress {
  steps: GettingStartedStep[];
  doneCount: number;
  total: number;
  nextStep?: GettingStartedStep;
  isComplete: boolean;
}

export interface GettingStartedInput {
  hasProfile: boolean;
  analysesCount: number;
  routineStepCount: number;
}

export function getGettingStartedProgress({
  hasProfile,
  analysesCount,
  routineStepCount,
}: GettingStartedInput): GettingStartedProgress {
  const steps: GettingStartedStep[] = [
    { id: "survey", href: "/onboarding", done: hasProfile },
    { id: "scan", href: "/scan", done: analysesCount > 0 },
    { id: "routine", href: "/routine", done: routineStepCount > 0 },
  ];
  const doneCount = steps.filter((step) => step.done).length;

  return {
    steps,
    doneCount,
    total: steps.length,
    nextStep: steps.find((step) => !step.done),
    isComplete: doneCount === steps.length,
  };
}

export function countRoutineSteps(routine: RoutineState | null): number {
  if (!routine) return 0;
  return routine.morning.length + routine.evening.length;
}
