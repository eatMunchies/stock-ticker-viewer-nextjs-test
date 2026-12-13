export type Trend = "up" | "down" | "flat";

export function trendOf(value: number | null | undefined): Trend | null {
  if (value == null) return null;
  return value > 0 ? "up" : value < 0 ? "down" : "flat";
}

export const TREND_TONE = { up: "gain", down: "loss", flat: "neutral" } as const;