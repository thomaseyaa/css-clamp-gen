export { generateClamp } from "./clamp";
export type { ClampOptions } from "./clamp";

export { buildScale } from "./scale";
export type { Scale, ScaleStep, ScaleOptions } from "./scale";

export { TAILWIND_TYPOGRAPHY } from "./typography";

export { buildModularScale, SCALE_RATIOS } from "./presets";
export type { ScaleRatio, ModularScaleOptions } from "./presets";

export { toTailwindConfig, toTailwindConfigMulti } from "./output/tailwind";
export type {
  TailwindOutputOptions,
  TailwindThemeKey,
} from "./output/tailwind";

export { toCssVariables } from "./output/css";
export type { CssOutputOptions } from "./output/css";

export { toDtcg, toDtcgDocument } from "./output/dtcg";
export type {
  DtcgOutputOptions,
  DtcgType,
  DtcgToken,
  DtcgGroup,
  DtcgDocument,
} from "./output/dtcg";

export {
  registerFormatter,
  getFormatter,
  listFormatters,
} from "./output";
export type { Formatter, FormatterContext } from "./output";

export { format } from "./format";

// Back-compat thin wrapper for the original 0.x API.
import { buildScale } from "./scale";
export function generateFluidScale(
  steps: { name: string; min: number; max: number }[],
  unit: "rem" | "px" = "rem",
): Record<string, string> {
  return buildScale({ steps, unit });
}
