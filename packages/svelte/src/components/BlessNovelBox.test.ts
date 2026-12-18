import { render } from "@testing-library/svelte";
import { describe, expect, it } from "vitest";
import BlessNovelBox from "./BlessNovelBox.svelte";

describe("BlessNovelBox", () => {
  it("hides decorative advance chevron on static instant boxes by default", () => {
    const { container } = render(BlessNovelBox, {
      props: { name: "Context", text: "Static summary.", instant: true },
    });
    expect(container.querySelector(".bless-novel__more")).toBeNull();
  });

  it("shows advance chevron when interactive or explicitly enabled", () => {
    const interactive = render(BlessNovelBox, {
      props: { name: "Speaker", text: "Line one.", instant: true, interactive: true },
    });
    expect(interactive.container.querySelector("button.bless-novel__more")).toBeTruthy();

    const explicit = render(BlessNovelBox, {
      props: { name: "Speaker", text: "Line one.", instant: true, more: true },
    });
    expect(explicit.container.querySelector("span.bless-novel__more")).toBeTruthy();
  });
});
