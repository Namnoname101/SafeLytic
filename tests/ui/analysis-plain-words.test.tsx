import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { FindingCard } from "@/components/analysis/finding-card";
import { SkinReactionLogger } from "@/components/shared/skin-reaction-logger";
import { en } from "@/lib/i18n/en";
import { I18nProvider } from "@/lib/i18n/use-t";
import { vi } from "@/lib/i18n/vi";
import type { AnalysisFinding } from "@/types/domain";
import {
  findVietnameseStrings,
  hardCodedVietnameseLines,
  VIETNAMESE_CHARACTERS,
} from "./helpers/copy-assertions";

const RESULT_PAGE_FILES = [
  "src/app/(app)/analysis/[id]/page.tsx",
  "src/components/analysis/finding-card.tsx",
  "src/components/shared/skin-reaction-logger.tsx",
];

const TECHNICAL_TAGS = /POS #|EVIDENCE|Knowledge Base|KB\)/;
const UPPERCASED_CONFIDENCE = /confidence\S*\.toUpperCase\(\)/;

const NIACINAMIDE_FINDING: AnalysisFinding = {
  id: "find-benefit-3",
  ingredientId: "ing-niacinamide",
  rawName: "Niacinamide",
  severity: "benefit",
  reasonCode: "SUPPORTIVE_ACTIVE",
  title: "Supports the skin barrier",
  explanation: "Niacinamide helps the skin hold on to moisture.",
  position: 3,
  positionBand: "top_5",
  section: "standard",
  attenuatedByRinseOff: false,
  ruleId: "RULE_SUPPORTIVE_ACTIVE",
  citations: [
    { source: "CIR", reference: "Int J Toxicol 2005;24 Suppl 3:1-31", summary: "Safe as used" },
    { source: "PubMed", reference: "PMID 15669447", summary: "Barrier support" },
  ],
};

function renderCard(finding = NIACINAMIDE_FINDING, ingredientSlug?: string): string {
  return renderToStaticMarkup(<FindingCard finding={finding} ingredientSlug={ingredientSlug} />);
}

function renderCardInEnglish(finding = NIACINAMIDE_FINDING): string {
  return renderToStaticMarkup(
    <I18nProvider initialLocale="en">
      <FindingCard finding={finding} ingredientSlug="niacinamide" />
    </I18nProvider>,
  );
}

describe("FindingCard", () => {
  it("names the ingredient and its position in plain words", () => {
    expect(renderCard()).toContain("Niacinamide · vị trí #3");
  });

  it("folds the citations behind a sources disclosure", () => {
    const html = renderCard();

    expect(html).toContain("<details");
    expect(html).toContain("Nguồn: 2 tài liệu khoa học");
  });

  it("keeps each citation reference inside the disclosure", () => {
    const html = renderCard();
    const disclosure = html.slice(html.indexOf("<details"), html.indexOf("</details>"));

    expect(disclosure).toContain("CIR: Int J Toxicol 2005;24 Suppl 3:1-31");
  });

  it("speaks of a single source in the singular", () => {
    const [firstCitation] = NIACINAMIDE_FINDING.citations;
    const html = renderCardInEnglish({ ...NIACINAMIDE_FINDING, citations: [firstCitation] });

    expect(html).toContain("Source: 1 scientific reference<");
  });

  it("shows no technical tags", () => {
    expect(renderCard()).not.toMatch(/POS #|EVIDENCE/);
  });

  it("links to the ingredient page when it has one", () => {
    const html = renderCard(NIACINAMIDE_FINDING, "niacinamide");

    expect(html).toContain('href="/ingredients/niacinamide"');
    expect(html).toContain(vi.analysis.lookupDetails);
  });

  it("renders no Vietnamese in English", () => {
    expect(renderCardInEnglish()).not.toMatch(VIETNAMESE_CHARACTERS);
  });
});

describe("Result page source", () => {
  it.each(RESULT_PAGE_FILES)("%s has no technical tags", (path) => {
    expect(readFileSync(path, "utf8")).not.toMatch(TECHNICAL_TAGS);
  });

  it.each(RESULT_PAGE_FILES)("%s does not shout the confidence level", (path) => {
    expect(readFileSync(path, "utf8")).not.toMatch(UPPERCASED_CONFIDENCE);
  });

  it.each(RESULT_PAGE_FILES)("%s has no hard-coded Vietnamese interface text", (path) => {
    expect(hardCodedVietnameseLines(path)).toEqual([]);
  });
});

const SPECTRUM_BANDS = ["top", "middle", "tail"] as const;
const DICTIONARIES = [
  ["vi", vi],
  ["en", en],
] as const;

function spectrumBandLabels(dictionary: typeof vi): string[] {
  return SPECTRUM_BANDS.map((band) => dictionary.spectrum[band]);
}

describe("SkinReactionLogger", () => {
  it("renders no Vietnamese in English", () => {
    const html = renderToStaticMarkup(
      <I18nProvider initialLocale="en">
        <SkinReactionLogger productName="Sample serum" />
      </I18nProvider>,
    );

    expect(html).not.toMatch(VIETNAMESE_CHARACTERS);
  });

  it("labels every reaction in Vietnamese", () => {
    const html = renderToStaticMarkup(<SkinReactionLogger productName="Sample serum" />);
    const missing = Object.values(vi.analysis.reactionLog.statuses).filter(
      (label) => !html.includes(label),
    );

    expect(missing).toEqual([]);
  });
});

describe("Result page dictionary", () => {
  it("titles the ingredient bar without the word spectrum", () => {
    expect(vi.spectrum.title).not.toMatch(/Phổ phân bố/);
  });

  it.each(DICTIONARIES)("%s ingredient bar bands avoid tail and percent shorthand", (_, dictionary) => {
    const shorthand = spectrumBandLabels(dictionary).filter((label) => /Đuôi|<\s*1%/.test(label));

    expect(shorthand).toEqual([]);
  });

  it.each(DICTIONARIES)("%s ingredient bar bands agree on showing no count", (_, dictionary) => {
    const counted = spectrumBandLabels(dictionary).filter((label) => label.includes("{count}"));

    expect(counted).toEqual([]);
  });

  it("has no Vietnamese in the English analysis copy", () => {
    expect(findVietnameseStrings(en.analysis)).toEqual([]);
  });
});
