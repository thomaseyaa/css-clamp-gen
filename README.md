# css-clamp-gen

Generate CSS `clamp()` values for fluid typography and spacing — and ship them
straight to Tailwind, CSS custom properties, or DTCG design tokens. No more
guessing viewport breakpoints.

## Install

```bash
npm i -D css-clamp-gen
```

## Quick start

```bash
# A single fluid value
npx css-clamp-gen 1 2
#   clamp(1rem, 0.6667rem + 1.0417vw, 2rem)

# A full Tailwind-style fluid type scale (xs..9xl)
npx css-clamp-gen --scale tailwind

# Drop it straight into a Tailwind config
npx css-clamp-gen --scale tailwind --format tailwind > tailwind.fluid.cjs

# Or as CSS variables
npx css-clamp-gen --scale tailwind --format css --prefix fluid- > tokens.css

# Or as DTCG design tokens
npx css-clamp-gen --scale tailwind --format dtcg > fontSize.tokens.json
```

## CLI

```
css-clamp-gen <min> <max> [options]
css-clamp-gen --scale <preset> [options]

  --px               Input values are in px (default: rem)
  --min-vp <value>   Min viewport in px (default: 320)
  --max-vp <value>   Max viewport in px (default: 1280)
  --root <value>     Root font size in px (default: 16)
  --scale <preset>   Generate a full scale ("tailwind")
  --format <fmt>     Output format: clamp | tailwind | css | dtcg
  --theme <key>      Tailwind theme key (default: fontSize)
  --prefix <value>   Variable / utility prefix
  --group <key>      DTCG token group (default: fontSize)
  --output <path>    Write the result to a file instead of stdout
```

## Programmatic API

### Single value

```ts
import { generateClamp } from "css-clamp-gen";

const fontSize = generateClamp({ minSize: 1, maxSize: 2 });
// "clamp(1rem, 0.6667rem + 1.0417vw, 2rem)"
```

### Custom fluid scale

```ts
import { buildScale } from "css-clamp-gen";

const scale = buildScale({
  steps: [
    { name: "sm", min: 0.875, max: 1 },
    { name: "base", min: 1, max: 1.25 },
    { name: "lg", min: 1.25, max: 2 },
  ],
});
```

### Tailwind-style preset

```ts
import { buildScale, TAILWIND_TYPOGRAPHY } from "css-clamp-gen";

const scale = buildScale({ steps: TAILWIND_TYPOGRAPHY });
```

### Modular scale (musical ratios)

```ts
import { buildModularScale, buildScale } from "css-clamp-gen";

const steps = buildModularScale({
  base: 1,
  ratio: "perfect-fourth", // 1.333
  steps: 6,
  belowBase: 2,
});

const scale = buildScale({ steps });
```

Supported ratios: `minor-second`, `major-second`, `minor-third`, `major-third`,
`perfect-fourth`, `augmented-fourth`, `perfect-fifth`, `golden`. Numeric ratios
are accepted too.

### Outputs

Every output format is exposed both as a dedicated helper and through a single
`format(name, scale)` dispatcher backed by a registry.

```ts
import {
  buildScale,
  format,
  toTailwindConfig,
  toCssVariables,
  toDtcg,
  TAILWIND_TYPOGRAPHY,
} from "css-clamp-gen";

const scale = buildScale({ steps: TAILWIND_TYPOGRAPHY });

// Direct helpers
toTailwindConfig(scale, { theme: "fontSize", fullConfig: true });
toCssVariables(scale, { prefix: "fluid-" });
toDtcg(scale, { group: "fontSize", type: "dimension" });

// Registry dispatcher (used by the CLI)
format("tailwind", scale, { options: { theme: "spacing" } });
format("css", scale, { options: { prefix: "fluid-" } });
format("dtcg", scale, { options: { group: "fontSize" } });
```

You can register your own formatters too:

```ts
import { registerFormatter, format } from "css-clamp-gen";

registerFormatter("scss", (scale) =>
  Object.entries(scale)
    .map(([name, value]) => `$fluid-${name}: ${value};`)
    .join("\n"),
);

format("scss", scale);
```

## Playground

A small Vite + React app lives in `playground/` for tweaking values and copying
the generated output live.

```bash
cd playground
npm install
npm run dev
```

## License

MIT
