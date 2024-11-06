export function round(value: number, decimals: number = 4): number {
  return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

export function pxToRem(px: number, rootFontSize: number): number {
  return round(px / rootFontSize);
}

export interface SlopeIntercept {
  slopeVw: number;
  interceptRem: number;
}

export function slopeIntercept(
  minRem: number,
  maxRem: number,
  minViewport: number,
  maxViewport: number,
): SlopeIntercept {
  const slope = ((maxRem - minRem) / (maxViewport - minViewport)) * 100;
  const intercept = minRem - (slope / 100) * minViewport;
  return {
    slopeVw: round(slope),
    interceptRem: round(intercept),
  };
}
