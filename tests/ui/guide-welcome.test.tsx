import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { WelcomeSlides } from "@/components/guide/welcome-slides";
import { Dialog } from "@/components/ui/dialog";
import { en } from "@/lib/i18n/en";
import type { Locale } from "@/lib/i18n/types";
import { I18nProvider } from "@/lib/i18n/use-t";
import { vi } from "@/lib/i18n/vi";
import { findVietnameseStrings } from "./helpers/copy-assertions";

const noop = () => {};

function renderSlides(
  props: { hasProfile: boolean; initialSlide?: number },
  locale: Locale = "vi",
): string {
  return renderToStaticMarkup(
    <I18nProvider initialLocale={locale}>
      <Dialog open>
        <WelcomeSlides onClose={noop} {...props} />
      </Dialog>
    </I18nProvider>,
  );
}

describe("WelcomeSlides", () => {
  it("first card introduces SafeLytic with a skip option", () => {
    const html = renderSlides({ hasProfile: false });

    expect(html).toContain(vi.guide.welcome.slides.intro.title);
    expect(html).toContain(vi.guide.welcome.skip);
  });

  it("last card sends newcomers to the survey", () => {
    const html = renderSlides({ hasProfile: false, initialSlide: 2 });

    expect(html).toContain('href="/onboarding"');
    expect(html).toContain(vi.guide.welcome.startSurvey);
    expect(html).toContain(vi.guide.welcome.later);
  });

  it("last card sends profiled users to scan", () => {
    const html = renderSlides({ hasProfile: true, initialSlide: 2 });

    expect(html).toContain('href="/scan"');
    expect(html).toContain(vi.guide.welcome.scanProduct);
    expect(html).not.toContain('href="/onboarding"');
  });

  it("renders in English", () => {
    const html = renderSlides({ hasProfile: false }, "en");

    expect(html).toContain(en.guide.welcome.slides.intro.title);
  });

  it("English guide copy has no Vietnamese characters", () => {
    expect(findVietnameseStrings(en.guide)).toEqual([]);
  });

  it("makes each card title a focus target so slide changes are announced", () => {
    const html = renderSlides({ hasProfile: false, initialSlide: 2 });

    expect(html).toMatch(/<h2[^>]*tabindex="-1"[^>]*>[^<]*Bước 2: Quét sản phẩm/);
  });
});
