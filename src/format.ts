import { Scale } from "./scale";
import { getFormatter, FormatterContext } from "./output";

/**
 * Convenience helper that picks a formatter by name and applies it to a Scale.
 *
 * Equivalent to `getFormatter(name)(scale, ctx)` but reads more naturally at
 * call sites.
 */
export function format(
  name: string,
  scale: Scale,
  ctx: FormatterContext = {},
): string {
  return getFormatter(name)(scale, ctx);
}
