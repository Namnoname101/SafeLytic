import { describe, expect, it } from "vitest";
import { shouldAutoOpenWelcome } from "@/lib/guide/welcome-visibility";

const newVisitorOnHome = { seen: false, hasProfile: false, pathname: "/" };

describe("shouldAutoOpenWelcome", () => {
  it("opens for a new visitor on home", () => {
    expect(shouldAutoOpenWelcome(newVisitorOnHome)).toBe(true);
  });

  it.each(["/scan", "/discover", "/ingredients/niacinamide", "/analysis/abc"])(
    "opens on deep link %s",
    (pathname) => {
      expect(shouldAutoOpenWelcome({ ...newVisitorOnHome, pathname })).toBe(true);
    },
  );

  it("stays closed once seen", () => {
    expect(shouldAutoOpenWelcome({ ...newVisitorOnHome, seen: true })).toBe(false);
  });

  it("stays closed for users with a profile", () => {
    expect(
      shouldAutoOpenWelcome({ ...newVisitorOnHome, hasProfile: true }),
    ).toBe(false);
  });

  it.each(["/onboarding", "/admin", "/admin/curation"])(
    "stays closed on %s",
    (pathname) => {
      expect(shouldAutoOpenWelcome({ ...newVisitorOnHome, pathname })).toBe(false);
    },
  );

  it("excludes by path segment only", () => {
    expect(
      shouldAutoOpenWelcome({ ...newVisitorOnHome, pathname: "/administrator" }),
    ).toBe(true);
  });
});
