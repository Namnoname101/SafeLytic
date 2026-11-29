import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { SurveyWelcome } from "@/components/guide/survey-welcome";
import { I18nProvider } from "@/lib/i18n/use-t";
import { vi } from "@/lib/i18n/vi";

const noop = () => {};

function renderSurveyWelcome(): string {
  return renderToStaticMarkup(
    <I18nProvider initialLocale="vi">
      <SurveyWelcome onStartSurvey={noop} onExploreAsGuest={noop} />
    </I18nProvider>,
  );
}

describe("SurveyWelcome", () => {
  it("shows the first welcome card", () => {
    expect(renderSurveyWelcome()).toContain(vi.guide.welcome.slides.intro.title);
  });

  it("offers guest mode", () => {
    expect(renderSurveyWelcome()).toContain(vi.guide.welcome.exploreAsGuest);
  });

  it("does not show the survey step counter", () => {
    expect(renderSurveyWelcome()).not.toContain("01 / 04");
  });

  it("makes the card title the page's h1 and a focus target", () => {
    expect(renderSurveyWelcome()).toMatch(
      new RegExp(`<h1[^>]*tabindex="-1"[^>]*>${vi.guide.welcome.slides.intro.title}</h1>`),
    );
  });

  it("renders no h2 while the cards are the page's first screen", () => {
    expect(renderSurveyWelcome()).not.toContain("<h2");
  });
});

describe("Onboarding hand-off from the welcome cards", () => {
  const onboardingPage = readFileSync("src/app/(app)/onboarding/page.tsx", "utf8");

  it("makes question 1's heading focusable", () => {
    expect(onboardingPage).toMatch(/<h1\s+ref=\{questionOneHeadingRef\}\s+tabIndex=\{-1\}/);
  });

  it("moves focus to question 1's heading when the welcome closes", () => {
    expect(onboardingPage).toContain("questionOneHeadingRef.current?.focus()");
  });
});
