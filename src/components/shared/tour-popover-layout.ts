/** Viewport-space box of the spotlighted target (padding included), plus the card's height. */
export interface TourMeasurements {
  top: number;
  left: number;
  width: number;
  height: number;
  vw: number;
  vh: number;
  cardHeight: number;
}

export interface PopoverLayout {
  popoverW: number;
  popoverLeft: number;
  placement: "bottom" | "top" | "dock";
  topPx: number;
  /** Set only when the card is taller than the free height and must scroll. */
  maxHeight?: number;
  arrowX: number;
}

const EDGE_GAP = 12;
const TARGET_GAP = 14;
const PHONE_BOTTOM_BAR_CLEARANCE = 96;
const BOTTOM_BAR_HIDDEN_FROM_WIDTH = 768;

function safeBottomEdge({ vw, vh }: TourMeasurements): number {
  const clearance = vw < BOTTOM_BAR_HIDDEN_FROM_WIDTH ? PHONE_BOTTOM_BAR_CLEARANCE : EDGE_GAP;
  return vh - clearance;
}

export function computePopoverLayout(measurements: TourMeasurements): PopoverLayout {
  const { top, left, width, height, vw, cardHeight } = measurements;
  const bottom = top + height;
  const popoverW = Math.min(380, vw - 24);
  const targetCenterX = left + width / 2;
  const popoverLeft = Math.max(12, Math.min(vw - popoverW - 12, targetCenterX - popoverW / 2));
  const arrowX = Math.max(24, Math.min(popoverW - 24, targetCenterX - popoverLeft));

  const safeBottom = safeBottomEdge(measurements);
  const freeHeight = safeBottom - EDGE_GAP;
  const cardH = Math.min(cardHeight, freeHeight);

  let placement: PopoverLayout["placement"] = "dock";
  let preferredTop = safeBottom - cardH;
  if (bottom + TARGET_GAP + cardH <= safeBottom) {
    placement = "bottom";
    preferredTop = bottom + TARGET_GAP;
  } else if (top - TARGET_GAP - cardH >= EDGE_GAP) {
    placement = "top";
    preferredTop = top - TARGET_GAP - cardH;
  }

  return {
    popoverW,
    popoverLeft,
    placement,
    topPx: Math.max(EDGE_GAP, Math.min(preferredTop, safeBottom - cardH)),
    maxHeight: cardHeight > freeHeight ? freeHeight : undefined,
    arrowX,
  };
}

/** Full content height of the card (borders included), even while it is height-bounded. */
export function measureCardHeight(card: HTMLElement | null): number {
  if (!card) return 0;
  return card.scrollHeight + card.offsetHeight - card.clientHeight;
}
