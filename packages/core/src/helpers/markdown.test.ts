import { expect, it } from "vitest";
import {
  safeMarkdownUrl,
  slugifyHeading,
  extractMarkdownHeadings,
  parseGfmCallout,
  splitMarkdownChapters,
  estimateMarkdownStats,
} from "./markdown";
it("checks schemes after removing whitespace and controls", () => {
  for (const url of ["JaVaScript:x", "data:x", "vbscript:x", "java\t scr\0ipt:x"])
    expect(safeMarkdownUrl(url)).toBeUndefined();
  for (const url of ["HTTPS://example.com", "http://a", "mailto:a", "tel:1", "./file", "#part"])
    expect(safeMarkdownUrl(url)).toBe(url);
});
const heading = (text: string, depth = 2) => ({ type: "heading", text, depth });
it("resolves natural suffix collisions even inside quotes", () => {
  expect(slugifyHeading("!!!")).toBe("section");
  const tokens = [
    heading("Été!"),
    heading("été-2"),
    { type: "blockquote", tokens: [heading("Été", 6), heading("Été")] },
  ];
  const headings = extractMarkdownHeadings(tokens, 3, "doc-");
  expect(headings.map((h) => h.id)).toEqual(["doc-été", "doc-été-2", "doc-été-3", "doc-été-4"]);
  expect(headings.map((h) => h.level)).toEqual([4, 4, 6, 4]);
});
it.each(["Note", "Tip", "Important", "Warning", "Caution"])(
  "preserves formatted %s bodies",
  (title) => {
    const text = "[!" + title + "]\nBody";
    const token = {
      type: "blockquote",
      tokens: [{ type: "paragraph", text, tokens: [{ type: "text", text }] }],
    };
    const before = structuredClone(token);
    const result = parseGfmCallout(token);
    expect(result).toMatchObject({ title, kind: title.toLowerCase() });
    expect(result?.bodyTokens[0]?.tokens?.[0]?.text).toBe("Body");
    expect(token).toEqual(before);
    expect(
      parseGfmCallout({
        type: "blockquote",
        tokens: [{ type: "paragraph", text: "[!TIP] inline" }],
      }),
    ).toBeNull();
  },
);
it("partitions every prefix without losing unknown tokens", () => {
  const tokens = [
    { type: "unknown" },
    heading("Intro"),
    heading("Intro"),
    heading("Nested", 3),
    { type: "space" },
  ];
  for (let n = 0; n <= tokens.length; n++) {
    const prefix = tokens.slice(0, n);
    const chapters = splitMarkdownChapters(prefix);
    expect(chapters.flatMap((c) => c.tokens)).toEqual(prefix);
    expect(new Set(chapters.map((c) => c.id)).size).toBe(chapters.length);
  }
});
it("counts prose and rounds up at each minute boundary", () => {
  for (let n = 0; n < 500; n++)
    expect(estimateMarkdownStats("# " + "word ".repeat(n))).toEqual({
      words: n,
      minutes: Math.ceil(n / 230),
    });
});
it("counts repeated occurrences of the same token", () => {
  const repeated = Array(3).fill(heading("Repeat"));
  const ids = ["repeat", "repeat-2", "repeat-3"];
  expect(extractMarkdownHeadings(repeated).map((h) => h.id)).toEqual(ids);
  expect(splitMarkdownChapters(repeated).map((c) => c.id)).toEqual(ids);
});
