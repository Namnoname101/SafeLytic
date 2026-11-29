import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { WelcomeSlides } from "@/components/guide/welcome-slides";
import { en } from "@/lib/i18n/en";
import type { Locale } from "@/lib/i18n/types";
import { I18nProvider } from "@/lib/i18n/use-t";
import { vi } from "@/lib/i18n/vi";
import { findVietnameseStrings } from "./helpers/copy-assertions";

const noop = () => {};

function renderSlides(initialSlide?: number, locale: Locale = "vi"): string {
  return renderToStaticMarkup(
    <I18nProvider initialLocale={locale}>
      <WelcomeSlides onStartSurvey={noop} initialSlide={initialSlide} />
    </I18nProvider>,
  );
}

describe("WelcomeSlides", () => {
  it("first card introduces SafeLytic with a skip option", () => {
    const html = renderSlides();

    expect(html).toContain(vi.guide.welcome.slides.intro.title);
    expect(html).toContain(vi.guide.welcome.skip);
  });

  it("last card offers the survey as a button, not a link", () => {
    const html = renderSlides(2);

    expect(html).toContain(vi.guide.welcome.startSurvey);
    expect(html).not.toContain("href=");
  });

  it("renders in English", () => {
    expect(renderSlides(0, "en")).toContain(en.guide.welcome.slides.intro.title);
  });

  it("describes the survey as 4 taps in both languages", () => {
    expect(vi.guide.welcome.slides.survey.title).toContain("4 chạm");
    expect(en.guide.welcome.slides.survey.title).toContain("4-tap");
  });

  it("English welcome copy has no Vietnamese characters", () => {
    expect(findVietnameseStrings(en.guide.welcome)).toEqual([]);
  });

  it("drops the dialog-only and profiled-user labels", () => {
    expect("later" in vi.guide.welcome).toBe(false);
    expect("scanProduct" in vi.guide.welcome).toBe(false);
  });

  it("makes each card title a focus target so slide changes are announced", () => {
    expect(renderSlides(2)).toMatch(/<h2[^>]*tabindex="-1"[^>]*>[^<]*Bước 2: Quét sản phẩm/);
  });
});
