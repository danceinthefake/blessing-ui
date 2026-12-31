import { blessExpressions, type BlessExpressionOptions } from "blessing-ui";

export type Passage = "chapter" | "handover";
export const heights = ["7rem", "8rem", "9rem", "11rem"] as const;

export interface Example extends BlessExpressionOptions {
  passage: Passage;
  height: (typeof heights)[number];
  reader: boolean;
  open: boolean;
}

export function readExample(url: URL, passage: Passage): Example | undefined {
  const query = url.searchParams;
  if (query.get("passage") !== passage) return;
  const cue = query.get("cue");
  return {
    passage,
    open: query.get("open") === "true",
    height: heights.find((height) => height === query.get("height")) ?? "8rem",
    reader: query.get("reader") !== "false",
    expression: blessExpressions.find((name) => name === query.get("reading")),
    expressionMotion: cue === "on" ? true : cue === "off" ? false : undefined,
  };
}

export function exampleURL(page: URL, example: Example, share = false) {
  const url = new URL(page.pathname, page.origin);
  const query = url.searchParams;
  // Keep the existing section overrides separate from this component's choices.
  if (share) {
    const section = blessExpressions.find(
      (name) => name === page.searchParams.get("expression"),
    );
    if (section) query.set("expression", section);
    if (page.searchParams.get("motion") === "off") query.set("motion", "off");
  } else {
    url.search = page.search;
    for (const key of ["open", "height", "reader", "reading", "cue"])
      query.delete(key);
  }
  query.set("passage", example.passage);
  if (example.open) query.set("open", "true");
  if (example.height !== "8rem") query.set("height", example.height);
  if (!example.reader) query.set("reader", "false");
  if (example.expression) query.set("reading", example.expression);
  if (example.expressionMotion !== undefined)
    query.set("cue", example.expressionMotion ? "on" : "off");
  url.hash = "excerpt-" + example.passage;
  return url;
}
