export type Values = Record<string, unknown>;

export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const decimals = (step: number) => (String(step).split('.')[1] || '').length;

export const roundTo = (value: number, step: number) =>
  Number((Math.round(value / step) * step).toFixed(decimals(step)));
