import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { InciSpectrumBar } from "@/components/shared/inci-spectrum-bar";
import { ScannerViewfinder } from "@/components/shared/scanner-viewfinder";
import { en } from "@/lib/i18n/en";
import { parseAndResolveInciList } from "@/lib/rules/inci-normalizer";
import { vi } from "@/lib/i18n/vi";
import { collectStrings, findVietnameseStrings } from "./helpers/copy-assertions";

const VIEWFINDER_JARGON = /EXIF|OCR|Tesseract|FDA|Rule Engine|Vision/;
const SCANNER_JARGON = /EXIF|OCR|Tesseract|FDA OTC|Rule Engine|Vision AI|\bKB\b/;

describe("Scan flow plain words", () => {
  it("viewfinder speaks plain words", () => {
    const html = renderToStaticMarkup(
      <ScannerViewfinder
        title="t"
        subtitle={vi.scanner.photoPrivacyNote}
        inputId="x"
        onFileChange={() => {}}
      />,
    );

    expect(html).not.toMatch(VIEWFINDER_JARGON);
    expect(html).toContain(vi.scanner.photoPrivacyNote);
  });

  it("scanner copy has no jargon in either language", () => {
    const strings = [...collectStrings(vi.scanner), ...collectStrings(en.scanner)];

    expect(strings.filter((text) => SCANNER_JARGON.test(text))).toEqual([]);
  });

  it("English plain-word copy has no Vietnamese characters", () => {
    const { photoStatus, sourceLabels, sectionLabels, ingredientCountBadge, spellingFixed } =
      en.scanner;

    const plainWordCopy = {
      photoStatus,
      sourceLabels,
      sectionLabels,
      ingredientCountBadge,
      spellingFixed,
      photoPrivacyNote: en.scanner.photoPrivacyNote,
    };

    expect(collectStrings(plainWordCopy)).toHaveLength(17);
    expect(findVietnameseStrings(plainWordCopy)).toEqual([]);
  });

  it("ingredient bar legend in the confirmation step speaks plain words", () => {
    const { items } = parseAndResolveInciList("Aqua, Glycerin, Niacinamide");
    const html = renderToStaticMarkup(<InciSpectrumBar items={items} findings={[]} />);

    expect(html).not.toMatch(/\bKB\b/);
    expect(html).toContain(vi.spectrum.legend.notInLibrary);
  });

  it("photo privacy note promises only what happens on the device", () => {
    expect(vi.scanner.photoPrivacyNote).not.toMatch(/xử lý ngay trên máy/);
    expect(en.scanner.photoPrivacyNote).not.toMatch(/processed on your device/i);
    expect(vi.scanner.photoPrivacyNote).toMatch(/vị trí/i);
    expect(en.scanner.photoPrivacyNote).toMatch(/location/i);
  });
});
