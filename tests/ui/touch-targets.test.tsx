import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { GettingStartedChecklist } from "@/components/guide/getting-started-checklist";
import { SkinIngredientGuidePanel } from "@/components/shared/skin-ingredient-guide-panel";
import { SAMPLE_PERSONAS } from "@/lib/data/personas";
import { getGettingStartedProgress } from "@/lib/guide/getting-started";
import { en } from "@/lib/i18n/en";
import { interpolate } from "@/lib/i18n/translate";
import { vi } from "@/lib/i18n/vi";

const TAP_HEIGHT = "min-h-11";
const TAP_WIDTH = "min-w-11";

function classesOf(tag: string): string[] {
  return (tag.match(/class="([^"]*)"/)?.[1] ?? "").split(" ");
}

function ingredientLinkTags(): string[] {
  const html = renderToStaticMarkup(
    <SkinIngredientGuidePanel profile={SAMPLE_PERSONAS[0].profile} />,
  );
  return html.match(/<a [^>]*href="\/ingredients\/[^"]*"[^>]*>/g) ?? [];
}

function checklistHideButtonTag(): string {
  const progress = getGettingStartedProgress({
    hasProfile: true,
    analysesCount: 0,
    routineStepCount: 0,
  });
  const html = renderToStaticMarkup(
    <GettingStartedChecklist progress={progress} onHide={() => {}} />,
  );
  return html.match(/<button[^>]*>[^<]*<\/button>/)?.[0] ?? "";
}

describe("Touch targets", () => {
  it("renders ingredient links in the skin guide panel", () => {
    expect(ingredientLinkTags().length).toBeGreaterThan(0);
  });

  it("gives every ingredient link in the skin guide panel a 44px tap height", () => {
    const short = ingredientLinkTags().filter((tag) => !classesOf(tag).includes(TAP_HEIGHT));

    expect(short).toEqual([]);
  });

  it("gives the checklist hide button a 44px tap width", () => {
    expect(classesOf(checklistHideButtonTag())).toContain(TAP_WIDTH);
  });
});

describe("Allergy remove label", () => {
  it.each([
    ["vi", vi],
    ["en", en],
  ] as const)("%s names the allergy being removed", (_, dictionary) => {
    expect(interpolate(dictionary.onboarding.removeAllergy, { name: "Parfum" })).toContain("Parfum");
  });
});
