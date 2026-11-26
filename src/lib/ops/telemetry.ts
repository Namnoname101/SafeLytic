export interface TelemetryEvent {
  requestId: string;
  event:
    | "scan.extract"
    | "analysis.evaluate"
    | "routine.conflict_check"
    | "ai.circuit_breaker_fallback";
  latencyMs: number;
  cacheHit: boolean;
  explanationMode?: "gemini_ai" | "fallback_template";
  unknownIngredientCount?: number;
  unknownIngredients?: string[];
  verdict?: string;
  timestamp: string;
}

const recentTelemetryBuffer: TelemetryEvent[] = [];

export function recordTelemetryEvent(
  eventInput: Omit<TelemetryEvent, "timestamp">,
): TelemetryEvent {
  const entry: TelemetryEvent = {
    ...eventInput,
    timestamp: new Date().toISOString(),
  };

  recentTelemetryBuffer.unshift(entry);
  if (recentTelemetryBuffer.length > 100) {
    recentTelemetryBuffer.pop();
  }

  return entry;
}

export function getRecentTelemetryEvents(): TelemetryEvent[] {
  return [...recentTelemetryBuffer];
}
