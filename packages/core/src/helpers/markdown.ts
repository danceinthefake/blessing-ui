/** Structural subset so core can work with different Markdown lexers. */
export interface MarkdownTokenLike {
  type: string;
  raw?: string;
  text?: string;
  depth?: number;
  tokens?: MarkdownTokenLike[];
  items?: MarkdownTokenLike[];
}
export interface MarkdownHeading {
  id: string;
  label: string;
  level: number;
  depth: number;
}
const titles = {
  note: "Note",
  tip: "Tip",
  important: "Important",
  warning: "Warning",
  caution: "Caution",
};
export type GfmCalloutKind = keyof typeof titles;
export interface GfmCallout {
  kind: GfmCalloutKind;
  title: string;
  bodyTokens: MarkdownTokenLike[];
}
export interface MarkdownChapter<T = MarkdownTokenLike> {
  index: number;
  id: string;
  title: string;
  tokens: T[];
}
export interface MarkdownStats {
  words: number;
  minutes: number;
}

export function safeMarkdownUrl(url: string): string | undefined {
  if (typeof url !== "string") return;
  const bare = url.replace(/[\u0000- \u007f]/g, "");
  return !/^[a-z][a-z0-9+.-]*:/i.test(bare) || /^(https?|mailto|tel):/i.test(bare)
    ? url
    : undefined;
}

export function slugifyHeading(text: string): string {
  return (
    text
      .normalize("NFC")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s-]/gu, "")
      .trim()
      .replace(/[\s-]+/g, "-")
      .replace(/^-|-$/g, "") || "section"
  );
}

export function extractMarkdownHeadings(
  tokens: readonly MarkdownTokenLike[],
  baseLevel = 2,
  idPrefix = "",
): MarkdownHeading[] {
  return headingEntries(tokens, baseLevel, idPrefix).map(([, heading]) => heading);
}

/** Share the same IDs between the outline and recursive token rendering. */
export function indexMarkdownHeadings(
  tokens: readonly MarkdownTokenLike[],
  baseLevel = 2,
  idPrefix = "",
) {
  return new Map(headingEntries(tokens, baseLevel, idPrefix));
}

function headingEntries(tokens: readonly MarkdownTokenLike[], baseLevel: number, idPrefix: string) {
  const headings: [MarkdownTokenLike, MarkdownHeading][] = [];
  const nextSuffix = new Map<string, number>();
  const used = new Set<string>();
  function visit(token: MarkdownTokenLike) {
    const depth = token?.depth;
    if (
      token?.type === "heading" &&
      typeof depth === "number" &&
      Number.isInteger(depth) &&
      depth >= 1 &&
      depth <= 6
    ) {
      const label = plainText(token);
      const stem = idPrefix + slugifyHeading(label);
      let id = stem;
      let suffix = nextSuffix.get(stem) ?? 2;
      while (used.has(id)) id = stem + "-" + suffix++;
      nextSuffix.set(stem, suffix);
      used.add(id);
      headings.push([token, { id, label, depth, level: Math.min(6, baseLevel + depth - 1) }]);
    }
    if (Array.isArray(token?.items)) token.items.forEach(visit);
    if (Array.isArray(token?.tokens)) token.tokens.forEach(visit);
  }
  tokens.forEach(visit);
  return headings;
}

function plainText(token: MarkdownTokenLike): string {
  if (Array.isArray(token?.tokens) && token.tokens.length)
    return token.tokens.map(plainText).join("");
  return typeof token?.text === "string" ? token.text : "";
}

export function parseGfmCallout(token: MarkdownTokenLike): GfmCallout | null {
  if (token?.type !== "blockquote" || !Array.isArray(token.tokens)) return null;
  const [first, ...rest] = token.tokens;
  if (first?.type !== "paragraph" || typeof first.text !== "string") return null;
  const marker = /^\[!(note|tip|important|warning|caution)\][ \t]*(?:\r?\n|$)/i;
  const match = marker.exec(first.text);
  if (!match) return null;
  const kind = match[1]!.toLowerCase() as GfmCalloutKind;
  const strip = (s?: string) => (typeof s === "string" ? s.replace(marker, "") : "");
  const text = strip(first.text);
  if (text) {
    const inline = Array.isArray(first.tokens) ? [...first.tokens] : [];
    const start = inline[0];
    if (start?.type === "text") {
      const body = strip(start.text);
      if (body) inline[0] = { ...start, raw: strip(start.raw), text: body };
      else inline.shift();
    }
    if (inline[0]?.type === "br") inline.shift();
    rest.unshift({
      ...first,
      text,
      raw: strip(first.raw),
      tokens: inline.length ? inline : [{ type: "text", text, raw: text }],
    });
  }
  return { kind, title: titles[kind], bodyTokens: rest };
}

export function splitMarkdownChapters<T extends MarkdownTokenLike>(
  tokens: readonly T[],
  splitDepth = 2,
): MarkdownChapter<T>[] {
  const headings = headingEntries(tokens, 2, "");
  let cursor = 0;
  const chapters: MarkdownChapter<T>[] = [];
  const ids = new Set(headings.map(([, h]) => h.id));
  let intro = "intro";
  while (ids.has(intro)) intro += "-1";
  for (const token of tokens) {
    let heading: MarkdownHeading | undefined;
    if (token?.type === "heading" && token.depth === splitDepth) {
      while (cursor < headings.length && headings[cursor]?.[0] !== token) cursor++;
      heading = headings[cursor++]?.[1];
    }
    if (heading || !chapters.length)
      chapters.push({
        index: chapters.length,
        id: heading?.id ?? intro,
        title: heading?.label ?? "",
        tokens: [],
      });
    chapters.at(-1)!.tokens.push(token);
  }
  return chapters;
}

export function estimateMarkdownStats(source: string, wpm = 230): MarkdownStats {
  const words = source.match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}'’-]*/gu)?.length ?? 0;
  return { words, minutes: words ? Math.max(1, Math.ceil(words / wpm)) : 0 };
}
