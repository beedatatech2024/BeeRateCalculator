export interface RateResults {
  y: number;
  x: number;
  w2High: number;
  w2Low: number;
  c2cHigh: number;
  c2cLow: number;
}

export const MIN_RATE = 30;
export const BENEFIT_DEDUCTION = 20;

export function computeRates(y: number): RateResults {
  const x = y - BENEFIT_DEDUCTION;
  return {
    y,
    x,
    w2High: x * 0.8,
    w2Low: x * 0.75,
    c2cHigh: x - 5,
    c2cLow: x - 10,
  };
}

export function formatUSD(value: number): string {
  return value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function sanitizeRateInput(raw: string): string {
  const cleaned = raw.replace(/[^0-9.]/g, '');
  const parts = cleaned.split('.');
  if (parts.length > 2) {
    return `${parts[0]}.${parts.slice(1).join('')}`;
  }
  return cleaned;
}
