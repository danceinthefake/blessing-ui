import { lexer } from "marked";
import { render, fireEvent } from "@testing-library/svelte";
import { expect, it } from "vitest";
import BlessMarkdownPreview from "./BlessMarkdownPreview.svelte";

const source = "# Opening\n\n## Chapter\n\n~~~ts\nlet x = 1;\n~~~";
it("opens on the manuscript with an outline, progress and code actions", () => {
  const { container, getByRole } = render(BlessMarkdownPreview, { source, lexer });
  expect(
    container.querySelector(".bless-markdown-preview--editorial .bless-markdown--measure"),
  ).toBeTruthy();
  expect(getByRole("navigation").querySelector("a")?.hash).toBe("#opening");
  expect(getByRole("progressbar")).toBeTruthy();
  expect(getByRole("button", { name: /Copy/ })).toBeTruthy();
});
it("updates the draft, preview and count in studio", async () => {
  const { getByRole, getByText, queryByRole } = render(BlessMarkdownPreview, {
    source,
    lexer,
    variant: "studio",
  });
  await fireEvent.input(getByRole("textbox"), { target: { value: "# New draft" } });
  expect(getByText(/2 words · 1 min read/)).toBeTruthy();
  expect(getByRole("heading").textContent).toContain("New draft");
  await fireEvent.click(getByText("Write"));
  expect(queryByRole("heading")).toBeNull();
  await fireEvent.click(getByText("Preview"));
  expect(queryByRole("textbox")).toBeNull();
  await fireEvent.click(getByText("Split"));
  expect(getByRole("textbox")).toBeTruthy();
});
it("keeps the intro and repeated chapters with unique targets", () => {
  const { container, getByText } = render(BlessMarkdownPreview, {
    source: "Intro\n\n## A\n\nFirst\n\n## A\n\nSecond",
    lexer,
    variant: "story",
  });
  expect(container.querySelectorAll(".bless-markdown-preview__chapter-tag")).toHaveLength(3);
  expect(getByText("Intro")).toBeTruthy();
  expect(container.querySelector("#a")?.textContent).toContain("First");
  expect(container.querySelector("#a-2")?.textContent).toContain("Second");
});
it("can edit an empty manuscript in place", async () => {
  const { getByText, getByRole } = render(BlessMarkdownPreview, {
    lexer,
    editable: true,
    labels: { empty: "Blank" },
  });
  expect(getByText("Blank")).toBeTruthy();
  await fireEvent.click(getByText("Edit"));
  await fireEvent.input(getByRole("textbox"), { target: { value: "Hello" } });
  await fireEvent.click(getByText("Done"));
  expect(getByText("Hello")).toBeTruthy();
});
it("opens safe images in the lightbox", async () => {
  const { getByRole } = render(BlessMarkdownPreview, { lexer, source: "![Sun](/sun.png)" });
  const dialog = document.querySelector("dialog")!;
  dialog.showModal = () => {
    dialog.open = true;
  };
  dialog.close = () => {
    dialog.open = false;
  };
  await fireEvent.click(getByRole("button", { name: /Sun/ }));
  expect(document.querySelector(".bless-lightbox__image")?.getAttribute("src")).toBe("/sun.png");
});
