import { describe, expect, it } from "vitest";
import { shouldShowSurveyWelcome } from "@/lib/guide/welcome-visibility";

describe("shouldShowSurveyWelcome", () => {
  it("shows for a newcomer who has not seen the welcome", () => {
    expect(shouldShowSurveyWelcome({ hasProfile: false, welcomeSeen: false })).toBe(true);
  });

  it("hides once the welcome has been seen", () => {
    expect(shouldShowSurveyWelcome({ hasProfile: false, welcomeSeen: true })).toBe(false);
  });

  it("hides for someone who already has a profile", () => {
    expect(shouldShowSurveyWelcome({ hasProfile: true, welcomeSeen: false })).toBe(false);
  });

  it("hides for a profiled user who has seen the welcome", () => {
    expect(shouldShowSurveyWelcome({ hasProfile: true, welcomeSeen: true })).toBe(false);
  });
});
