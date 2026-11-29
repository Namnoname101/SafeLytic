import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { AtelierHeader } from "@/components/layout/atelier-header";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import { I18nProvider } from "@/lib/i18n/use-t";
import { vi as viCopy } from "@/lib/i18n/vi";

const currentPath = vi.hoisted(() => ({ value: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => currentPath.value }));
vi.mock("@/hooks/use-safelytic-data", () => ({
  useSafeLyticData: () => ({ profile: null }),
}));

function render(node: React.ReactElement): string {
  return renderToStaticMarkup(<I18nProvider>{node}</I18nProvider>);
}

function linkMarkup(html: string, href: string): string {
  const start = html.indexOf(`href="${href}"`);
  return html.slice(html.lastIndexOf("<a", start), html.indexOf("</a>", start));
}

describe("MobileBottomNav", () => {
  const html = render(<MobileBottomNav />);

  it("raises a 56px scan button", () => {
    expect(linkMarkup(html, "/scan")).toContain("size-14");
  });

  it("uses the eyebrow size for every label and no 10px text", () => {
    expect(html).not.toContain("text-[10px]");
    for (const label of ["home", "discover", "scan", "routine", "profile"] as const) {
      const span = html.match(new RegExp(`<span[^>]*>${viCopy.nav[label]}</span>`))?.[0];
      expect(span, label).toContain("text-eyebrow");
      expect(span, label).toContain("tracking-[0.08em]");
    }
  });

  it("marks the scan link as the current page with a visible cue on /scan", () => {
    currentPath.value = "/scan";
    const scan = linkMarkup(render(<MobileBottomNav />), "/scan");
    currentPath.value = "/";
    expect(scan).toContain('aria-current="page"');
    expect(scan).toContain("outline-primary/50");
  });
});

describe("AtelierHeader", () => {
  const html = render(<AtelierHeader />);
  const scan = linkMarkup(html, "/scan");

  it("shows the full scan label from lg up", () => {
    expect(scan).toMatch(
      new RegExp(`hidden lg:inline[^>]*>${viCopy.nav.scanProduct}<`),
    );
  });

  it("shows the short scan label below lg", () => {
    expect(scan).toMatch(new RegExp(`lg:hidden[^>]*>${viCopy.nav.scan}<`));
  });

  it("makes the scan link a solid primary button", () => {
    expect(scan).toContain("bg-primary");
  });

  it.each([
    ["guide", /<button[^>]*header-guide-trigger[^>]*>/],
    ["theme", new RegExp(`<button[^>]*aria-label="${viCopy.nav.themeToggleDark}"[^>]*>`)],
    ["language", /<button[^>]*aria-label="[^"]*\(EN\)"[^>]*>/],
    ["ingredients shortcut", new RegExp(`<a[^>]*aria-label="${viCopy.nav.ingredients}"[^>]*>`)],
  ])("grows the %s button to 44px", (_name, pattern) => {
    expect(html.match(pattern)?.[0]).toContain("size-11");
  });

  it("marks the header scan link as current on /scan", () => {
    currentPath.value = "/scan";
    const scanOnScanPage = linkMarkup(render(<AtelierHeader />), "/scan");
    currentPath.value = "/";
    expect(scanOnScanPage).toContain('aria-current="page"');
    expect(scanOnScanPage).toContain("ring-primary/30");
  });

  it("keeps desktop nav links at 44px", () => {
    expect(linkMarkup(html, "/discover")).toContain("min-h-11");
  });
});
