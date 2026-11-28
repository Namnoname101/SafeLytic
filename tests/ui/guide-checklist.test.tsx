import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { GettingStartedChecklist } from "@/components/guide/getting-started-checklist";
import { getGettingStartedProgress } from "@/lib/guide/getting-started";
import { en } from "@/lib/i18n/en";
import { vi } from "@/lib/i18n/vi";
import { findVietnameseStrings } from "./helpers/copy-assertions";

const surveyDoneProgress = getGettingStartedProgress({
  hasProfile: true,
  analysesCount: 0,
  routineStepCount: 0,
});

function renderChecklist(): string {
  return renderToStaticMarkup(
    <GettingStartedChecklist progress={surveyDoneProgress} onHide={() => {}} />,
  );
}

describe("GettingStartedChecklist", () => {
  it("shows progress and all three steps", () => {
    const html = renderChecklist();

    expect(html).toContain("1/3 bước");
    expect(html).toContain(vi.guide.checklist.steps.survey.label);
    expect(html).toContain(vi.guide.checklist.steps.scan.label);
    expect(html).toContain(vi.guide.checklist.steps.routine.label);
  });

  it("offers an action only for the next step", () => {
    const html = renderChecklist();

    expect(html.match(/href="\/scan"/g)).toHaveLength(1);
    expect(html).not.toContain('href="/onboarding"');
    expect(html).not.toContain('href="/routine"');
  });

  it("marks done steps for screen readers", () => {
    expect(renderChecklist()).toContain(vi.guide.checklist.doneLabel);
  });

  it("offers a hide control", () => {
    expect(renderChecklist()).toContain(vi.guide.checklist.hide);
  });

  it("English checklist copy has no Vietnamese characters", () => {
    expect(findVietnameseStrings(en.guide.checklist)).toEqual([]);
  });
});
