import { Scale } from "../scale";

export interface CssOutputOptions {
  // Prefix for variable names (e.g. "--fluid-" → "--fluid-base").
  prefix?: string;
  // Wrap output in a :root { ... } block (default true).
  wrap?: boolean;
  // Selector to use when wrap=true (default ":root").
  selector?: string;
}

// Emit a Scale as CSS custom properties. Default selector is :root.
export function toCssVariables(
  scale: Scale,
  options: CssOutputOptions = {},
): string {
  const { prefix = "--", wrap = true, selector = ":root" } = options;

  const finalPrefix = prefix.startsWith("--") ? prefix : `--${prefix}`;

  const decls = Object.entries(scale)
    .map(([name, value]) => `  ${finalPrefix}${name}: ${value};`)
    .join("\n");

  if (!wrap) {
    return decls;
  }
  return `${selector} {\n${decls}\n}\n`;
}
