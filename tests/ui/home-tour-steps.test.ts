import { describe, expect, it } from "vitest";

import { buildHomeTourSteps } from "@/components/shared/tour-steps";

const withProfile = { hasProfile: true, hasAnalysis: false, hasRoutine: false };
const guest = { hasProfile: false, hasAnalysis: false, hasRoutine: false };

describe("buildHomeTourSteps", () => {
  it("leads with Scan for someone with a profile", () => {
    const ids = buildHomeTourSteps(withProfile).map((s) => s.id);
    expect(ids).toEqual(["home-scan", "home-matches", "home-search", "home-nav", "home-help"]);
  });

  it("starts a guest with the survey, then Scan", () => {
    const ids = buildHomeTourSteps(guest).map((s) => s.id);
    expect(ids).toEqual(["home-survey", "home-scan", "home-search", "home-nav", "home-help"]);
  });

  it("targets the scanner first and falls back to the scan buttons", () => {
    const scan = buildHomeTourSteps(withProfile)[0];
    expect(scan.targetSelectors).toEqual([
      '[data-tour="home-scanner"]',
      '[data-tour="home-scan-cta"]',
      '[data-tour="nav-scan"]',
      '[data-tour="mobile-nav-scan"]',
    ]);
  });

  it("numbers badges from position", () => {
    const steps = buildHomeTourSteps(guest);
    steps.forEach((step, index) => {
      expect(step.badgeVi.startsWith(`Bước ${index + 1} ·`)).toBe(true);
      expect(step.badgeEn.startsWith(`Step ${index + 1} ·`)).toBe(true);
    });
  });

  it("keeps jargon out of titles and bodies", () => {
    const text = [...buildHomeTourSteps(withProfile), ...buildHomeTourSteps(guest)]
      .flatMap((s) => [s.titleVi, s.titleEn, s.bodyVi, s.bodyEn])
      .join("\n");
    expect(text).not.toMatch(/EXIF|INCI|hồ sơ da của bạn đã sẵn sàng/i);
  });

  it("sends the matches step to compatible products", () => {
    const matches = buildHomeTourSteps(withProfile)[1];
    expect(matches.ctaHref).toBe("/discover?fit=compatible");
    expect(matches.targetSelectors).toEqual(['[data-tour="home-primary-cta"]']);
  });
});
