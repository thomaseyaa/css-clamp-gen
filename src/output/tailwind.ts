import { Scale } from "../scale";

export interface TailwindOutputOptions {
  // Name of the theme key, e.g. "fontSize" or "spacing".
  theme?: string;
  // Whether to emit a full tailwind.config.js shape (module.exports) or just
  // the inner object literal.
  fullConfig?: boolean;
}

// Format a Scale as a tailwind config snippet. Designed to be copy-pasted into
// `theme.extend.<theme>` (default theme key is `fontSize`).
export function toTailwindConfig(
  scale: Scale,
  options: TailwindOutputOptions = {},
): string {
  const { theme = "fontSize", fullConfig = false } = options;

  const entries = Object.entries(scale)
    .map(([name, value]) => `    "${name}": "${value}"`)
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

function indent(text: string, spaces: number): string {
  const pad = " ".repeat(spaces);
  return text
    .split("\n")
    .map((line) => (line.length > 0 ? pad + line : line))
    .join("\n");
}
