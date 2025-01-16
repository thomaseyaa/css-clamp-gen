import { Scale } from "../scale";

export interface DtcgOutputOptions {
  // Token group name (e.g. "fontSize", "spacing"). Used as top-level key.
  group?: string;
  // Token $type to emit (default "dimension").
  type?: DtcgType;
  // If true, return the JSON object instead of a serialised string.
  raw?: boolean;
  // Optionally attach a $description to every emitted token.
  description?: string;
}

// Subset of DTCG types we actually emit. Spec source:
// https://design-tokens.github.io/community-group/format/#types
export type DtcgType =
  | "dimension"
  | "fontSize"
  | "lineHeight"
  | "letterSpacing"
  | "duration"
  | "number";

// Design Tokens Community Group (DTCG) format.
// See https://design-tokens.github.io/community-group/format/
export interface DtcgToken {
  $value: string;
  $type: DtcgType;
  $description?: string;
}

export type DtcgGroup = Record<string, DtcgToken>;
export type DtcgDocument = Record<string, DtcgGroup>;

function buildTokens(scale: Scale, opts: DtcgOutputOptions): DtcgGroup {
  const { type = "dimension", description } = opts;
  const tokens: DtcgGroup = {};
  for (const [name, value] of Object.entries(scale)) {
    const token: DtcgToken = { $value: value, $type: type };
    if (description) {
      token.$description = description;
    }
    tokens[name] = token;
  }
  return tokens;
}

export function toDtcg(scale: Scale, options: DtcgOutputOptions = {}): string {
  const { group = "fontSize" } = options;
  const doc: DtcgDocument = { [group]: buildTokens(scale, options) };
  return JSON.stringify(doc, null, 2);
}

export function toDtcgDocument(
  scale: Scale,
  options: DtcgOutputOptions = {},
): DtcgDocument {
  const { group = "fontSize" } = options;
  return { [group]: buildTokens(scale, options) };
}
