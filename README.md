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
```

## Programmatic API

```ts
import { generateClamp, generateFluidScale } from "css-clamp-gen";

// Single value
const fontSize = generateClamp({ minSize: 1, maxSize: 2 });
// "clamp(1rem, 0.6667rem + 1.0417vw, 2rem)"

// Full type scale
const scale = generateFluidScale([
  { name: "sm", min: 0.875, max: 1 },
  { name: "base", min: 1, max: 1.25 },
  { name: "lg", min: 1.25, max: 2 },
  { name: "xl", min: 1.5, max: 3 },
]);
```

## License

MIT
