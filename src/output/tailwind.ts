import { Scale } from "../scale";

export type TailwindThemeKey =
  | "fontSize"
  | "spacing"
  | "lineHeight"
  | "borderRadius"
  | "width"
  | "height"
  | (string & {});

export interface TailwindOutputOptions {
  // Name of the theme key, e.g. "fontSize" or "spacing".
  theme?: TailwindThemeKey;
  // Whether to emit a full tailwind.config.js shape (module.exports) or just
  // the inner object literal.
  fullConfig?: boolean;
  // Prefix each utility name (e.g. "fluid-" → "fluid-base", "fluid-lg").
  prefix?: string;
}

// Format a Scale as a tailwind config snippet. Designed to be copy-pasted into
// `theme.extend.<theme>` (default theme key is `fontSize`).
export function toTailwindConfig(
  scale: Scale,
  options: TailwindOutputOptions = {},
): string {
  const { theme = "fontSize", fullConfig = false, prefix = "" } = options;

  const entries = Object.entries(scale)
    .map(([name, value]) => `    "${prefix}${name}": "${value}"`)
    .join(",\n");

  const inner = `{\n${entries}\n  }`;

  if (!fullConfig) {
    return inner;
  }

  return [
    "/** @type {import('tailwindcss').Config} */",
    "module.exports = {",
    "  theme: {",
    "    extend: {",
    `      ${theme}: ${indent(inner, 6).trimStart()},`,
    "    },",
    "  },",
    "};",
    "",
  ].join("\n");
}

// Convenience: produce a config snippet that extends multiple theme keys at
// once (e.g. fontSize AND spacing share the same scale).
export function toTailwindConfigMulti(
  themes: Record<string, Scale>,
  options: Omit<TailwindOutputOptions, "theme"> = {},
): string {
  const { fullConfig = false, prefix = "" } = options;

  const inner = Object.entries(themes)
    .map(([key, scale]) => {
      const entries = Object.entries(scale)
        .map(([name, value]) => `      "${prefix}${name}": "${value}"`)
        .join(",\n");
      return `    ${key}: {\n${entries}\n    }`;
    })
    .join(",\n");

  if (!fullConfig) {
    return `{\n${inner}\n  }`;
  }

  return [
    "/** @type {import('tailwindcss').Config} */",
    "module.exports = {",
    "  theme: {",
    "    extend: {",
    inner.replace(/^/gm, "  "),
    "    },",
    "  },",
    "};",
    "",
  ].join("\n");
}

function indent(text: string, spaces: number): string {
  const pad = " ".repeat(spaces);
  return text
    .split("\n")
    .map((line) => (line.length > 0 ? pad + line : line))
    .join("\n");
}
