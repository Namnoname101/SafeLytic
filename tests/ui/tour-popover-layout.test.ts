import { describe, expect, it } from "vitest";
import {
  computePopoverLayout,
  type TourMeasurements,
} from "@/components/shared/tour-popover-layout";

const PHONE = { vw: 390, vh: 844, left: 30, width: 330 };
const DESKTOP = { vw: 1440, vh: 900, left: 860, width: 380 };
const PHONE_BAR_TOP = 844 - 96;

function cardBottom(measurements: TourMeasurements): number {
  const layout = computePopoverLayout(measurements);
  return layout.topPx + (layout.maxHeight ?? measurements.cardHeight);
}

describe("computePopoverLayout", () => {
  it("places the card below a target when it fits there", () => {
    const layout = computePopoverLayout({ ...PHONE, top: 100, height: 50, cardHeight: 330 });

    expect(layout).toMatchObject({ placement: "bottom", topPx: 164 });
  });

  it("places the card above a target with no room below", () => {
    const layout = computePopoverLayout({ ...DESKTOP, top: 580, height: 66, cardHeight: 320 });

    expect(layout).toMatchObject({ placement: "top", topPx: 580 - 14 - 320 });
  });

  it("keeps the card's top on screen beside a target taller than the free space", () => {
    const layout = computePopoverLayout({ ...PHONE, top: 228, height: 412, cardHeight: 330 });

    expect(layout.topPx).toBeGreaterThanOrEqual(12);
  });

  it("keeps the card above the phone bottom bar beside a tall target", () => {
    expect(cardBottom({ ...PHONE, top: 228, height: 412, cardHeight: 330 })).toBeLessThanOrEqual(
      PHONE_BAR_TOP,
    );
  });

  it("keeps the card inside the desktop viewport beside a tall target", () => {
    expect(cardBottom({ ...DESKTOP, top: 170, height: 496, cardHeight: 320 })).toBeLessThanOrEqual(
      900 - 12,
    );
  });

  it("bounds a card taller than the free height so it scrolls inside the viewport", () => {
    const layout = computePopoverLayout({ ...PHONE, vh: 400, top: 100, height: 50, cardHeight: 500 });

    expect(layout).toMatchObject({ topPx: 12, maxHeight: 400 - 96 - 12 });
  });
});
