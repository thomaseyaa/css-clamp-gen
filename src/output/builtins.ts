import { toTailwindConfig } from "./tailwind";
import { toCssVariables } from "./css";
import { toDtcg, DtcgType } from "./dtcg";
import { Formatter } from "./index";

export function registerBuiltins(
  register: (name: string, fmt: Formatter) => void,
): void {
  register("clamp", (scale) =>
    Object.entries(scale)
      .map(([name, value]) => `${name.padEnd(6)} ${value}`)
      .join("\n"),
  );

  register("tailwind", (scale, ctx) =>
    toTailwindConfig(scale, {
      theme: ctx.options?.theme ?? "fontSize",
      fullConfig: ctx.options?.full !== "false",
      prefix: ctx.options?.prefix ?? "",
    }),
  );

  register("css", (scale, ctx) =>
    toCssVariables(scale, {
      prefix: ctx.options?.prefix ?? "--",
      wrap: ctx.options?.wrap !== "false",
      selector: ctx.options?.selector ?? ":root",
    }),
  );

  register("dtcg", (scale, ctx) =>
    toDtcg(scale, {
      group: ctx.options?.group ?? "fontSize",
      type: (ctx.options?.type as DtcgType) ?? "dimension",
    }),
  );
}
