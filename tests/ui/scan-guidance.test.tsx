import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { SampleScanCard } from "@/components/guide/sample-scan-card";
import { ScanHowItWorks } from "@/components/guide/scan-how-it-works";
import { en } from "@/lib/i18n/en";
import { vi } from "@/lib/i18n/vi";
import { findVietnameseStrings } from "./helpers/copy-assertions";

describe("Scan guidance", () => {
  it("shows the three scan steps and explains INCI", () => {
    const html = renderToStaticMarkup(<ScanHowItWorks />);

    expect(html).toContain(vi.scanner.howItWorksSteps.choose);
    expect(html).toContain(vi.scanner.howItWorksSteps.check);
    expect(html).toContain(vi.scanner.howItWorksSteps.result);
    expect(html).toContain(vi.scanner.inciExplainer);
  });

  it("sample card offers a sample product", () => {
    const html = renderToStaticMarkup(<SampleScanCard onTrySample={() => {}} />);

    expect(html).toContain(vi.scanner.sampleCard.title);
    expect(html).toContain(vi.scanner.sampleCard.cta);
    expect(html).toContain('type="button"');
  });

  it("English scanner guidance has no Vietnamese characters", () => {
    const { howItWorksSteps, useWhen, sampleCard, samplePresets, inciExplainer } = en.scanner;
    const { confirmationStepLabel, confirmationGateDesc } = en.scanner;

    expect(
      findVietnameseStrings({
        howItWorksSteps,
        useWhen,
        sampleCard,
        samplePresets,
        inciExplainer,
        confirmationStepLabel,
        confirmationGateDesc,
      }),
    ).toEqual([]);
  });
});
