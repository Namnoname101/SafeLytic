import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROLES: Record<string, [size: string, leading: string]> = {
  reading: ["1rem", "1.6"],
  label: ["1.0625rem", "1.4"],
  title: ["1.1875rem", "1.3"],
  subtitle: ["0.9375rem", "1.5"],
  chip: ["0.8125rem", "1.3"],
  eyebrow: ["0.75rem", "1.4"],
};

const FORBIDDEN = /\btext-(xs|sm|base)\b|text-\[(?:[0-9]|1[0-9])px\]/;

const EXCLUDED = [
  "src/app/(app)/admin/", // out of scope (spec non-goal)
  "src/components/layout/desktop-sidebar.tsx", // not rendered anywhere
  "src/components/layout/disclaimer-banner.tsx", // not rendered anywhere
  "src/components/shared/lab-telemetry-hud.tsx", // not rendered anywhere
];

// Files still waiting for their text-size pass. Each pass task removes its files.
const PENDING: string[] = [
  "src/app/(app)/analysis/[id]/page.tsx",
  "src/app/(app)/compare/page.tsx",
  "src/app/(app)/discover/page.tsx",
  "src/app/(app)/error.tsx",
  "src/app/(app)/ingredients/[slug]/page.tsx",
  "src/app/(app)/ingredients/page.tsx",
  "src/app/(app)/onboarding/page.tsx",
  "src/app/(app)/page.tsx",
  "src/app/(app)/profile/page.tsx",
  "src/app/(app)/routine/page.tsx",
  "src/app/(app)/scan/page.tsx",
  "src/app/not-found.tsx",
  "src/app/offline/page.tsx",
  "src/components/guide/getting-started-checklist.tsx",
  "src/components/guide/sample-scan-card.tsx",
  "src/components/guide/scan-how-it-works.tsx",
  "src/components/layout/app-shell.tsx",
  "src/components/layout/atelier-header.tsx",
  "src/components/layout/mobile-bottom-nav.tsx",
  "src/components/shared/coverage-radial-gauge.tsx",
  "src/components/shared/error-summary.tsx",
  "src/components/shared/first-visit-guide.tsx",
  "src/components/shared/inci-spectrum-bar.tsx",
  "src/components/shared/scanner-viewfinder.tsx",
  "src/components/shared/skin-ingredient-guide-panel.tsx",
  "src/components/shared/skin-reaction-logger.tsx",
  "src/components/shared/verdict-badge.tsx",
  "src/components/ui/alert.tsx",
  "src/components/ui/card.tsx",
  "src/components/ui/dialog.tsx",
  "src/components/ui/input.tsx",
  "src/components/ui/label.tsx",
  "src/components/ui/select.tsx",
  "src/components/ui/tabs.tsx",
  "src/components/ui/textarea.tsx",
];

function listTsx(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) return listTsx(path);
    return path.endsWith(".tsx") ? [path.split("\\").join("/")] : [];
  });
}

const files = listTsx("src").filter(
  (file) => !EXCLUDED.some((excluded) => file.startsWith(excluded)),
);

describe("named text sizes", () => {
  const css = readFileSync("src/app/globals.css", "utf8");

  it.each(Object.entries(ROLES))("defines text-%s", (name, [size, leading]) => {
    expect(css).toContain(`--text-${name}: ${size};`);
    expect(css).toContain(`--text-${name}--line-height: ${leading};`);
  });

  it("passed files use only named text sizes", () => {
    const offenders = files.filter(
      (file) =>
        !PENDING.includes(file) && FORBIDDEN.test(readFileSync(file, "utf8")),
    );
    expect(offenders).toEqual([]);
  });

  it("every pending file still needs its pass", () => {
    const clean = PENDING.filter(
      (file) => !FORBIDDEN.test(readFileSync(file, "utf8")),
    );
    expect(clean).toEqual([]);
  });
});
