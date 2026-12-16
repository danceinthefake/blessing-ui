import { lexer } from "marked";
import { createRawSnippet } from "svelte";
import { render, fireEvent } from "@testing-library/svelte";
import { expect, it, vi } from "vitest";
import BlessMarkdown from "./BlessMarkdown.svelte";

it("keeps ordinary Markdown safe without anchors or enabled tasks", () => {
  const source =
    "# Title\n\n<script>alert(1)</script>\n\n[bad](javascript:x) ![alt](data:x)\n\n- [ ] do";
  const { container, getByRole } = render(BlessMarkdown, { source, lexer });
  expect(container.querySelector("script,a,img,h2[id]")).toBeNull();
  expect(container.textContent).toContain("<script>");
  expect(getByRole("checkbox").hasAttribute("disabled")).toBe(true);
});
it("links duplicate headings and preserves formatted callout content", () => {
  const { container, getByRole } = render(BlessMarkdown, {
    lexer,
    source: "# **One**\n\n# One\n\n> [!TIP]\n> Try *this*",
    anchors: true,
    idPrefix: "doc-",
  });
  expect(container.querySelector("#doc-one-2 a")?.getAttribute("href")).toBe("#doc-one-2");
  const note = getByRole("note", { name: "Tip" });
  expect(note.querySelector("em")?.textContent).toBe("this");
  expect(note.textContent).not.toContain("[!TIP]");
});
it("delegates code and safe images only", () => {
  const snippet = createRawSnippet(() => ({ render: () => "<span>custom</span>" }));
  const { getAllByText } = render(BlessMarkdown, {
    lexer,
    source: "~~~ts\nx\n~~~\n\n![pic](/ok) ![bad](javascript:x)",
    code: snippet,
    image: snippet,
  });
  expect(getAllByText("custom")).toHaveLength(2);
});
it("numbers tasks across nested lists", async () => {
  const oncheckbox = vi.fn();
  const { getAllByRole } = render(BlessMarkdown, {
    lexer,
    source: "- [ ] first\n  - [x] nested",
    oncheckbox,
  });
  await fireEvent.click(getAllByRole("checkbox")[1]!);
  expect(oncheckbox).toHaveBeenCalledWith(1, false);
});
