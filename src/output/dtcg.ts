import { Scale } from "../scale";

export interface DtcgOutputOptions {
  // Token group name (e.g. "fontSize", "spacing"). Used as top-level key.
  group?: string;
  // Token $type to emit (default "dimension").
  type?: "dimension" | "fontSize" | string;
  // If true, return the JSON object instead of a serialised string.
  raw?: boolean;
}

// Design Tokens Community Group (DTCG) format.
// See https://design-tokens.github.io/community-group/format/
export interface DtcgToken {
  $value: string;
  $type: string;
}

export type DtcgGroup = Record<string, DtcgToken>;
export type DtcgDocument = Record<string, DtcgGroup>;

export function toDtcg(scale: Scale, options: DtcgOutputOptions = {}): string {
  const { group = "fontSize", type = "dimension" } = options;

  const tokens: DtcgGroup = {};
  for (const [name, value] of Object.entries(scale)) {
    tokens[name] = { $value: value, $type: type };
  }

  const doc: DtcgDocument = { [group]: tokens };
  return JSON.stringify(doc, null, 2);
}

export function toDtcgDocument(
  scale: Scale,
  options: DtcgOutputOptions = {},
): DtcgDocument {
  const { group = "fontSize", type = "dimension" } = options;
  const tokens: DtcgGroup = {};
  for (const [name, value] of Object.entries(scale)) {
    tokens[name] = { $value: value, $type: type };
  }
  return { [group]: tokens };
}
