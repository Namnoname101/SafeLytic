import { describe, expect, it } from "vitest";
import { en } from "@/lib/i18n/en";
import { interpolate } from "@/lib/i18n/translate";
import { vi } from "@/lib/i18n/vi";
import { findVietnameseStrings, VIETNAMESE_CHARACTERS } from "./helpers/copy-assertions";

const LIBRARY_COUNTS = { kb: 1541, cosing: "30,080" };

describe("Page eyebrows", () => {
  it("scan eyebrow is in Vietnamese in Vietnamese mode", () => {
    expect(vi.scanner.eyebrow).toMatch(VIETNAMESE_CHARACTERS);
  });

  it("English scanner copy has no Vietnamese", () => {
    expect(findVietnameseStrings(en.scanner)).toEqual([]);
  });

  it("English ingredients copy has no Vietnamese", () => {
    expect(findVietnameseStrings(en.ingredients)).toEqual([]);
  });

  it.each([
    ["vi", vi],
    ["en", en],
  ] as const)("%s ingredients eyebrow shows both library counts", (_, dictionary) => {
    const eyebrow = interpolate(dictionary.ingredients.libraryEyebrow, LIBRARY_COUNTS);

    expect(eyebrow).toMatch(/1541.*30,080/);
  });
});
