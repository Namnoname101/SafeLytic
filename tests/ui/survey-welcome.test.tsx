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
});
