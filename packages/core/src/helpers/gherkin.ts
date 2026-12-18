// Lightweight Gherkin tokenizer for scenario display with hanging step indents.

export type GherkinTokenKind = "indent" | "keyword" | "placeholder" | "tag" | "comment" | "text";

export interface GherkinToken {
  kind: GherkinTokenKind;
  text: string;
}

export interface GherkinLine {
  kind: "header" | "step" | "tag" | "comment" | "blank" | "text";
  tokens: GherkinToken[];
}

export interface BlessGherkinExample {
  name?: string;
  headers: string[];
  rows: string[][];
}

const HEADER_RE = /^(\s*)(Scenario Outline:|Scenario Template:|Scenario:|Background:|Feature:|Rule:|Examples:)(.*)$/;
const STEP_RE = /^(\s*)(Given|When|Then|And|But|\*)(\s+.*|$)/;
const PLACEHOLDER_RE = /(<[^<>\s][^<>]*>)/g;

/** Tokenize Gherkin source into lines for structured rendering. */
export function tokenizeGherkin(source: string): GherkinLine[] {
  if (!source) return [];
  return source.replace(/\r\n?/g, "\n").split("\n").map(tokenizeLine);
}

function tokenizeLine(raw: string): GherkinLine {
  if (!raw.trim()) {
    return { kind: "blank", tokens: [] };
  }
  const trimmed = raw.trimStart();
  const indent = raw.slice(0, raw.length - trimmed.length);
  if (trimmed.startsWith("#")) {
    return {
      kind: "comment",
      tokens: [
        ...(indent ? [{ kind: "indent" as const, text: indent }] : []),
        { kind: "comment" as const, text: trimmed },
      ],
    };
  }
  if (trimmed.startsWith("@")) {
    const tokens: GherkinToken[] = indent ? [{ kind: "indent", text: indent }] : [];
    for (const part of trimmed.split(/(\s+)/)) {
      if (!part) continue;
      tokens.push({ kind: part.startsWith("@") ? "tag" : "text", text: part });
    }
    return { kind: "tag", tokens };
  }
  const header = HEADER_RE.exec(raw);
  if (header) {
    return {
      kind: "header",
      tokens: [
        ...(header[1] ? [{ kind: "indent" as const, text: header[1] }] : []),
        { kind: "keyword" as const, text: header[2]! },
        ...splitPlaceholders(header[3] ?? ""),
      ],
    };
  }
  const step = STEP_RE.exec(raw);
  if (step) {
    return {
      kind: "step",
      tokens: [
        ...(step[1] ? [{ kind: "indent" as const, text: step[1] }] : []),
        { kind: "keyword" as const, text: step[2]! },
        ...splitPlaceholders(step[3] ?? ""),
      ],
    };
  }
  return { kind: "text", tokens: splitPlaceholders(raw) };
}

function splitPlaceholders(text: string): GherkinToken[] {
  if (!text) return [];
  const tokens: GherkinToken[] = [];
  let last = 0;
  for (const match of text.matchAll(PLACEHOLDER_RE)) {
    const idx = match.index ?? 0;
    if (idx > last) tokens.push({ kind: "text", text: text.slice(last, idx) });
    tokens.push({ kind: "placeholder", text: match[0] });
    last = idx + match[0].length;
  }
  if (last < text.length) tokens.push({ kind: "text", text: text.slice(last) });
  return tokens;
}
