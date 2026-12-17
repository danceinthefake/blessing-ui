import { describe, expect, it } from "vitest";
import { tokenizeGherkin } from "./gherkin";

describe("tokenizeGherkin", () => {
  it("tokenizes headers, steps, placeholders, tags, and comments", () => {
    const lines = tokenizeGherkin(
      [
        "@smoke @auth",
        "# Login flow",
        "Scenario Outline: User signs in with <role>",
        "  Given a user has role <role>",
        "  When the user submits valid credentials",
        "  Then the dashboard opens",
      ].join("\n"),
    );

    expect(lines.map((l) => l.kind)).toEqual(["tag", "comment", "header", "step", "step", "step"]);
    expect(lines[2]!.tokens).toEqual([
      { kind: "keyword", text: "Scenario Outline:" },
      { kind: "text", text: " User signs in with " },
      { kind: "placeholder", text: "<role>" },
    ]);
    expect(lines[3]!.tokens).toEqual([
      { kind: "indent", text: "  " },
      { kind: "keyword", text: "Given" },
      { kind: "text", text: " a user has role " },
      { kind: "placeholder", text: "<role>" },
    ]);
  });

  it("does not treat words starting with a keyword as keywords", () => {
    const lines = tokenizeGherkin("  Android device boots");
    expect(lines[0]!.kind).toBe("text");
  });
});
