/** Number formatting for scores and percentages in the UI. */
export function formatNumber(value: number, digits = 0): string {
  if (!Number.isFinite(value)) return "—";
  return value.toFixed(digits);
}

export function percent(value: number): string {
  return `${Math.round(value * 100)}%`;
}
