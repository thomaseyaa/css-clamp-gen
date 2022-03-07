export interface ClampOptions {
  minSize: number;
  maxSize: number;
  minViewport?: number;
  maxViewport?: number;
  unit?: "rem" | "px";
  rootFontSize?: number;
}

function round(value: number, decimals: number = 4): number {
  return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

function pxToRem(px: number, rootFontSize: number): number {
  return round(px / rootFontSize);
}

export function generateClamp(options: ClampOptions): string {
  const {
    minSize,
    maxSize,
    minViewport = 320,
    maxViewport = 1280,
    unit = "rem",
    rootFontSize = 16,
  } = options;

  if (minSize >= maxSize) {
    throw new Error("minSize must be less than maxSize");
  }
  if (minViewport >= maxViewport) {
    throw new Error("minViewport must be less than maxViewport");
  }

  const minRem = unit === "px" ? pxToRem(minSize, rootFontSize) : minSize;
  const maxRem = unit === "px" ? pxToRem(maxSize, rootFontSize) : maxSize;
  const minVp = minViewport;
  const maxVp = maxViewport;

  const slope = (maxRem - minRem) / (maxVp - minVp) * 100;
  const intercept = minRem - (slope / 100) * minVp;

  const slopeVw = round(slope);
  const interceptRem = round(intercept);

  const preferred = interceptRem >= 0
    ? `${interceptRem}rem + ${slopeVw}vw`
    : `${slopeVw}vw - ${round(Math.abs(interceptRem))}rem`;

  return `clamp(${minRem}rem, ${preferred}, ${maxRem}rem)`;
}

export function generateFluidScale(steps: { name: string; min: number; max: number }[], unit: "rem" | "px" = "rem"): Record<string, string> {
  const result: Record<string, string> = {};
  for (const step of steps) {
    result[step.name] = generateClamp({ minSize: step.min, maxSize: step.max, unit });
  }
  return result;
}
