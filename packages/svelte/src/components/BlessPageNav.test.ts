import { render, screen } from "@testing-library/svelte";
import { describe, expect, it } from "vitest";
import BlessPageNav from "./BlessPageNav.svelte";

describe("BlessPageNav", () => {
  it("renders previous and next chapter links with optional codes", () => {
    render(BlessPageNav, {
      props: {
        prev: { label: "Prologue", href: "/prologue", code: "CH-01" },
        next: { label: "Epilogue", href: "/epilogue", code: "CH-03", kicker: "Next chapter" },
      },
    });

    const nav = screen.getByRole("navigation", { name: "Page navigation" });
    expect(nav).toBeTruthy();
    expect(screen.getByText("Prologue").closest("a")?.getAttribute("href")).toBe("/prologue");
    expect(screen.getByText("Epilogue").closest("a")?.getAttribute("href")).toBe("/epilogue");
    expect(screen.getByText("CH-01")).toBeTruthy();
    expect(screen.getByText("Next chapter")).toBeTruthy();
  });

  it("renders nothing when neither prev nor next is provided", () => {
    const { container } = render(BlessPageNav, { props: {} });
    expect(container.querySelector("nav")).toBeNull();
  });
});
