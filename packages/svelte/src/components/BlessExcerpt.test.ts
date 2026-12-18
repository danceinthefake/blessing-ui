import { fireEvent, render, screen } from "@testing-library/svelte";
import { createRawSnippet } from "svelte";
import { describe, expect, it } from "vitest";
import BlessExcerpt from "./BlessExcerpt.svelte";

const bodySnippet = (html: string) =>
  createRawSnippet(() => ({
    render: () => `<div>${html}</div>`,
  }));

describe("BlessExcerpt", () => {
  it("renders title nameplate and rich content without controls when not overflowing", () => {
    render(BlessExcerpt, {
      props: {
        title: "Chapter notes",
        children: bodySnippet("<p>Short paragraph.</p>"),
      },
    });

    expect(screen.getByText("Chapter notes")).toBeTruthy();
    expect(screen.getByText("Short paragraph.")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Expand full" })).toBeNull();
  });

  it("toggles inline expanded state and sticky footer when controls are active", async () => {
    const { container } = render(BlessExcerpt, {
      props: {
        title: "Long specification",
        alwaysControls: true,
        children: bodySnippet("<p>Detailed table and notes.</p>"),
      },
    });

    const expandBtn = screen.getByRole("button", { name: "Expand full" });
    expect(expandBtn.getAttribute("aria-expanded")).toBe("false");
    expect(container.querySelector(".bless-excerpt__fade")).toBeTruthy();

    await fireEvent.click(expandBtn);

    const collapseBtn = screen.getByRole("button", { name: "Collapse" });
    expect(collapseBtn.getAttribute("aria-expanded")).toBe("true");
    expect(container.querySelector(".bless-excerpt__fade")).toBeNull();
    expect(container.querySelector(".bless-excerpt__footer--sticky")).toBeTruthy();
  });

  it("renders custom labels and ink tone", () => {
    const { container } = render(BlessExcerpt, {
      props: {
        title: "Technical plan",
        tone: "ink",
        alwaysControls: true,
        labels: { expand: "Show all", openReader: "Read in modal" },
        children: bodySnippet("<p>Plan details.</p>"),
      },
    });

    expect(container.querySelector(".bless-excerpt--ink")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Show all" })).toBeTruthy();
    expect(screen.getAllByRole("button", { name: "Read in modal" }).length).toBeGreaterThan(0);
  });

  it("forwards readerSize to the reader modal dialog", () => {
    const { container } = render(BlessExcerpt, {
      props: {
        title: "Wide document",
        alwaysControls: true,
        readerSize: "full",
        children: bodySnippet("<p>Wide table content.</p>"),
      },
    });
    expect(container.querySelector("dialog.bless-modal--full")).toBeTruthy();
  });
});
