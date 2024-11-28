import { buildScale } from "../src/scale";
import { TAILWIND_TYPOGRAPHY } from "../src/typography";

describe("default tailwind scale", () => {
  it("produces a stable clamp() for every step", () => {
    const scale = buildScale({ steps: TAILWIND_TYPOGRAPHY });
    expect(scale).toMatchSnapshot();
  });
});

describe("buildScale", () => {
  it("respects custom viewports across all steps", () => {
    const small = buildScale({
      steps: TAILWIND_TYPOGRAPHY,
      minViewport: 320,
      maxViewport: 768,
    });
    const wide = buildScale({
      steps: TAILWIND_TYPOGRAPHY,
      minViewport: 320,
      maxViewport: 1440,
    });
    expect(small["base"]).not.toEqual(wide["base"]);
  });
});
