import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { HomeScanner } from "@/components/home/home-scanner";
import { I18nProvider } from "@/lib/i18n/use-t";
import { vi } from "@/lib/i18n/vi";
import { VIETNAMESE_CHARACTERS } from "./helpers/copy-assertions";

function renderScanner(showSampleLink = true): string {
  return renderToStaticMarkup(<HomeScanner showSampleLink={showSampleLink} />);
}

function archLinkMarkup(html: string): string {
  const archStart = html.indexOf('href="/scan"');
  return html.slice(archStart, html.indexOf("</a>", archStart));
}

describe("HomeScanner", () => {
  it("makes the arch a link to the scanner with a tour-targeted tap label", () => {
    const html = renderScanner();

    expect(html).toContain('data-tour="home-scanner"');
    expect(html).toContain('href="/scan"');
    expect(html).toContain(vi.dashboard.scanner.cta);
  });

  it.each(["photo", "search", "paste"])("offers a chip that opens the %s method", (method) => {
    expect(renderScanner()).toContain(`href="/scan?method=${method}"`);
  });

  it("offers the sample product when asked", () => {
    expect(renderScanner(true)).toContain('href="/scan?sample=1"');
  });

  it("hides the sample product link when not asked", () => {
    expect(renderScanner(false)).not.toContain("sample=1");
  });

  it("puts the tour target on the tap label inside the arch link", () => {
    expect(archLinkMarkup(renderScanner())).toMatch(/<span[^>]*data-tour="home-scanner"/);
  });

  it("keeps the decorative photo out of the arch link's accessible name", () => {
    expect(archLinkMarkup(renderScanner())).toMatch(/<img[^>]*alt=""/);
  });

  it("drops the photo description key", () => {
    expect("imageAlt" in vi.dashboard.scanner).toBe(false);
  });

  it("keeps the chips outside the arch link", () => {
    expect(archLinkMarkup(renderScanner())).not.toContain("<a");
  });

  it("renders no Vietnamese in English", () => {
    const html = renderToStaticMarkup(
      <I18nProvider initialLocale="en">
        <HomeScanner showSampleLink />
      </I18nProvider>,
    );

    expect(html).not.toMatch(VIETNAMESE_CHARACTERS);
  });
});
