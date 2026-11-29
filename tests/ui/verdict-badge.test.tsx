import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { VerdictBadge } from "@/components/shared/verdict-badge";

function badgeClass(size: "sm" | "md" | "lg"): string {
  const html = renderToStaticMarkup(<VerdictBadge verdict="compatible" size={size} />);
  return html.match(/class="([^"]*)"/)?.[1] ?? "";
}

describe("VerdictBadge", () => {
  it("shows the result-page verdict at label size", () => {
    expect(badgeClass("lg").split(" ")).toContain("text-label");
  });

  it.each(["sm", "md"] as const)("keeps the %s badge at chip size", (size) => {
    expect(badgeClass(size).split(" ")).toContain("text-chip");
  });
});
