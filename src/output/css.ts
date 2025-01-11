import { Scale } from "../scale";

export interface CssOutputOptions {
  // Prefix for variable names (e.g. "--fluid-" → "--fluid-base").
  // If the prefix doesn't start with "--" it gets prepended.
  prefix?: string;
  // Wrap output in a :root { ... } block (default true).
  wrap?: boolean;
  // Selector to use when wrap=true (default ":root").
  selector?: string;
  // Quote variable names that are not valid CSS identifiers (e.g. "2xl"
  // becomes "_2xl"). Defaults to true.
  sanitize?: boolean;
}

function sanitizeName(name: string): string {
  // CSS idents cannot start with a digit.
  return /^[0-9]/.test(name) ? `_${name}` : name;
}

// Emit a Scale as CSS custom properties. Default selector is :root.
export function toCssVariables(
  scale: Scale,
  options: CssOutputOptions = {},
): string {
  const {
    prefix = "--",
    wrap = true,
    selector = ":root",
    sanitize = true,
  } = options;

  const finalPrefix = prefix.startsWith("--") ? prefix : `--${prefix}`;

  const decls = Object.entries(scale)
    .map(([name, value]) => {
      const safe = sanitize ? sanitizeName(name) : name;
      return `  ${finalPrefix}${safe}: ${value};`;
    })
    .join("\n");

  if (!wrap) {
    return decls;
  }
  return `${selector} {\n${decls}\n}\n`;
}
