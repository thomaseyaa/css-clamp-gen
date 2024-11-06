import { pxToRem, round, slopeIntercept } from "./math";

export interface ClampOptions {
  minSize: number;
  maxSize: number;
  minViewport?: number;
  maxViewport?: number;
  unit?: "rem" | "px";
  rootFontSize?: number;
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

  const { slopeVw, interceptRem } = slopeIntercept(
    minRem,
    maxRem,
    minViewport,
    maxViewport,
  );

  const preferred =
    interceptRem >= 0
      ? `${interceptRem}rem + ${slopeVw}vw`
      : `${slopeVw}vw - ${round(Math.abs(interceptRem))}rem`;

  return `clamp(${minRem}rem, ${preferred}, ${maxRem}rem)`;
}

export function generateFluidScale(
  steps: { name: string; min: number; max: number }[],
  unit: "rem" | "px" = "rem",
): Record<string, string> {
  const result: Record<string, string> = {};
  for (const step of steps) {
    result[step.name] = generateClamp({
      minSize: step.min,
      maxSize: step.max,
      unit,
    });
  }
  return result;
}
