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
  /** Set only when the card is taller than the room it gets and must scroll. */
  maxHeight?: number;
  arrowX: number;
}

type VerticalLayout = Pick<PopoverLayout, "placement" | "topPx" | "maxHeight">;

const EDGE_GAP = 12;
const TARGET_GAP = 14;
const PHONE_BOTTOM_BAR_CLEARANCE = 96;
const BOTTOM_BAR_HIDDEN_FROM_WIDTH = 768;
/** Less room than this cannot show the card's header and footer controls plus some copy. */
const MIN_SIDE_ROOM = 200;

function safeBottomEdge({ vw, vh }: TourMeasurements): number {
  const clearance = vw < BOTTOM_BAR_HIDDEN_FROM_WIDTH ? PHONE_BOTTOM_BAR_CLEARANCE : EDGE_GAP;
  return vh - clearance;
}

/** Lowest edge a card above the target may reach: clear of the target and the phone bottom bar. */
function cardBottomAboveTarget(measurements: TourMeasurements): number {
  return Math.min(measurements.top - TARGET_GAP, safeBottomEdge(measurements));
}

function roomAboveTarget(measurements: TourMeasurements): number {
  return cardBottomAboveTarget(measurements) - EDGE_GAP;
}

function roomBelowTarget(measurements: TourMeasurements): number {
  const { top, height } = measurements;
  return safeBottomEdge(measurements) - (top + height + TARGET_GAP);
}

export function computePopoverLayout(measurements: TourMeasurements): PopoverLayout {
  const { left, width, vw } = measurements;
  const popoverW = Math.min(380, vw - 24);
  const targetCenterX = left + width / 2;
  const popoverLeft = Math.max(12, Math.min(vw - popoverW - 12, targetCenterX - popoverW / 2));
  const arrowX = Math.max(24, Math.min(popoverW - 24, targetCenterX - popoverLeft));

  return { popoverW, popoverLeft, arrowX, ...verticalLayout(measurements) };
}

/**
 * Below the target when the card fits there, else above it. When it fits on neither side, the
 * card takes the roomier side and scrolls inside it, so it never covers the target. Only a target
 * too tall to leave usable room on either side gets the card docked over it.
 */
function verticalLayout(measurements: TourMeasurements): VerticalLayout {
  const { cardHeight } = measurements;
  const roomBelow = roomBelowTarget(measurements);
  const roomAbove = roomAboveTarget(measurements);

  if (cardHeight <= roomBelow) return belowTarget(measurements);
  if (cardHeight <= roomAbove) return aboveTarget(measurements, cardHeight);
  if (Math.max(roomAbove, roomBelow) < MIN_SIDE_ROOM) return dockedOverTarget(measurements);
  return roomBelow >= roomAbove
    ? { ...belowTarget(measurements), maxHeight: roomBelow }
    : { ...aboveTarget(measurements, roomAbove), maxHeight: roomAbove };
}

function belowTarget({ top, height }: TourMeasurements): VerticalLayout {
  return { placement: "bottom", topPx: top + height + TARGET_GAP };
}

function aboveTarget(measurements: TourMeasurements, cardHeight: number): VerticalLayout {
  return { placement: "top", topPx: cardBottomAboveTarget(measurements) - cardHeight };
}

function dockedOverTarget(measurements: TourMeasurements): VerticalLayout {
  const safeBottom = safeBottomEdge(measurements);
  const freeHeight = safeBottom - EDGE_GAP;
  const cardHeight = Math.min(measurements.cardHeight, freeHeight);
  return {
    placement: "dock",
    topPx: safeBottom - cardHeight,
    maxHeight: measurements.cardHeight > freeHeight ? freeHeight : undefined,
  };
}

/**
 * Full content height of the card (borders included), even while its body is height-bounded and
 * scrolls. Measured without the beak, which hangs outside the card's box.
 */
export function measureCardHeight(card: HTMLElement | null, body: HTMLElement | null): number {
  if (!card) return 0;
  const hiddenBodyHeight = body ? body.scrollHeight - body.clientHeight : 0;
  return card.offsetHeight + hiddenBodyHeight;
}
