# css-clamp-gen

Generate CSS `clamp()` values for fluid typography and spacing. No more guessing viewport breakpoints.

## Usage

```bash
npx css-clamp-gen 1 2
```

```
  clamp(1rem, 0.6667rem + 1.0417vw, 2rem)
```

## Options

```bash
# Input in pixels
npx css-clamp-gen 16 32 --px

# Custom viewport range
npx css-clamp-gen 1 3 --min-vp 375 --max-vp 1440

# Generate a full Tailwind-style fluid type scale
npx css-clamp-gen --scale tailwind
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
    { name: "xl", min: 1.5, max: 3 },
  ],
});
```

### Tailwind-style preset

```ts
import { buildScale, TAILWIND_TYPOGRAPHY } from "css-clamp-gen";

const scale = buildScale({ steps: TAILWIND_TYPOGRAPHY });
// { xs: "clamp(...)", sm: "...", base: "...", ..., "9xl": "..." }
```

### Output as Tailwind config

```ts
import { buildScale, toTailwindConfig, TAILWIND_TYPOGRAPHY } from "css-clamp-gen";

const scale = buildScale({ steps: TAILWIND_TYPOGRAPHY });
const snippet = toTailwindConfig(scale, { theme: "fontSize", fullConfig: true });
// /** @type {import('tailwindcss').Config} */
// module.exports = { theme: { extend: { fontSize: { xs: "clamp(...)", ... } } } };
```

Or straight from the CLI:

```bash
npx css-clamp-gen --scale tailwind --format tailwind > tailwind.fluid.cjs
npx css-clamp-gen --scale tailwind --format tailwind --theme spacing
```

### Output as CSS custom properties

```ts
import { buildScale, toCssVariables, TAILWIND_TYPOGRAPHY } from "css-clamp-gen";

const scale = buildScale({ steps: TAILWIND_TYPOGRAPHY });
console.log(toCssVariables(scale, { prefix: "fluid-" }));
// :root {
//   --fluid-xs: clamp(...);
//   ...
//   --fluid-_9xl: clamp(...);
// }
```

Or from the CLI:

```bash
npx css-clamp-gen --scale tailwind --format css --prefix fluid- > tokens.css
```

### Output as DTCG tokens

`css-clamp-gen` can emit [Design Tokens Community Group](https://design-tokens.github.io/community-group/format/)
JSON to plug into Style Dictionary, Tokens Studio, etc.

```ts
import { buildScale, toDtcg, TAILWIND_TYPOGRAPHY } from "css-clamp-gen";

const scale = buildScale({ steps: TAILWIND_TYPOGRAPHY });
const json = toDtcg(scale, { group: "fontSize", type: "dimension" });
```

```bash
npx css-clamp-gen --scale tailwind --format dtcg --group fontSize > fontSize.tokens.json
```

### Modular scale (musical ratios)

```ts
import { buildModularScale, buildScale } from "css-clamp-gen";

const steps = buildModularScale({
  base: 1, // 1rem
  ratio: "perfect-fourth", // 1.333
  steps: 6, // base + 6 steps up
  belowBase: 2, // 2 steps below (xs, sm)
});

const scale = buildScale({ steps });
```

Supported ratios: `minor-second`, `major-second`, `minor-third`, `major-third`,
`perfect-fourth`, `augmented-fourth`, `perfect-fifth`, `golden`. You can also
pass any numeric ratio.

## Playground

A small Vite + React app lives in `playground/` for tweaking values and copying
the generated `clamp()` / Tailwind / CSS / DTCG output.

```bash
cd playground
npm install
npm run dev
```

It imports the library straight from `../src` so you can iterate on the
generator and see the result live.

## License

MIT
