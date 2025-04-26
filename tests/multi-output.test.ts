import { buildScale } from "../src/scale";
import { TAILWIND_TYPOGRAPHY } from "../src/typography";
import { format } from "../src/format";

const scale = buildScale({ steps: TAILWIND_TYPOGRAPHY });

describe("multi-output snapshots", () => {
  it("clamp text dump is stable", () => {
    expect(format("clamp", scale)).toMatchSnapshot();
  });

  it("tailwind config is stable", () => {
    expect(
      format("tailwind", scale, { options: { theme: "fontSize" } }),
    ).toMatchSnapshot();
  });

  it("css variables are stable", () => {
    expect(
      format("css", scale, { options: { prefix: "fluid-" } }),
    ).toMatchSnapshot();
  });

  it("dtcg document is stable", () => {
    expect(
      format("dtcg", scale, { options: { group: "fontSize" } }),
    ).toMatchSnapshot();
  });
});
