import { render, screen } from "@testing-library/svelte";
import { describe, expect, it } from "vitest";
import BlessGherkin from "./BlessGherkin.svelte";

describe("BlessGherkin", () => {
  it("renders highlighted keywords, placeholders, description, and examples table", () => {
    const { container } = render(BlessGherkin, {
      props: {
        title: "Checkout",
        description: "Verify discount calculation.",
        code: [
          "Scenario Outline: Apply <tier> discount",
          "  Given a cart total of <total>",
          "  Then the final price is <final>",
        ].join("\n"),
        examples: [
          {
            name: "Standard tiers",
            headers: ["tier", "total", "final"],
            rows: [["gold", "100", "90"]],
          },
        ],
      },
    });

    expect(screen.getByText("Verify discount calculation.")).toBeTruthy();
    expect(container.querySelectorAll(".bless-gherkin__kw").length).toBe(3);
    expect(container.querySelectorAll(".bless-gherkin__placeholder").length).toBe(3);
    expect(container.querySelectorAll(".bless-gherkin__line--step").length).toBe(2);
    expect(screen.getByText("Examples — Standard tiers")).toBeTruthy();
    expect(screen.getByText("gold")).toBeTruthy();
  });
});
