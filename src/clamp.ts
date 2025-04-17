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

  let preferred: string;
  if (slopeVw === 0) {
    // Edge case: rounded slope collapses to 0 (sizes almost equal). Fall back
    // to the intercept so we don't emit an empty `+ 0vw` term.
    preferred = `${interceptRem}rem`;
  } else if (interceptRem === 0) {
    // Drop a "0rem +" prefix when the intercept is exactly zero.
    preferred = `${slopeVw}vw`;
  } else if (interceptRem > 0) {
    preferred = `${interceptRem}rem + ${slopeVw}vw`;
  } else {
    // Negative intercept: emit a subtraction instead of a leading minus sign.
    preferred = `${slopeVw}vw - ${round(Math.abs(interceptRem))}rem`;
  }

  return `clamp(${minRem}rem, ${preferred}, ${maxRem}rem)`;
}
