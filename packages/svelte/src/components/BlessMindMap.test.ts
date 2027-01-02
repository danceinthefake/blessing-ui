import { render } from "@testing-library/svelte";
import { describe, expect, it } from "vitest";
import BlessMindMap, { type BlessMindNode } from "./BlessMindMap.svelte";

// Read the nested list back into nodes, so that one assertion covers text, order and depth.
const outline = (list: Element): BlessMindNode[] =>
  Array.from(list.children, (item) => {
    const label = Array.from(item.childNodes)
      .filter((child) => child.nodeType === Node.TEXT_NODE)
      .map((child) => child.textContent)
      .join("")
      .trim();
    const nested = item.querySelector(":scope > ul");
    return nested ? { label, children: outline(nested) } : { label };
  });

describe("BlessMindMap", () => {
  it("keeps the full screen-reader outline when sibling and nested labels repeat", () => {
    const root: BlessMindNode = {
      label: "Draft",
      children: [
        {
          label: "Draft",
          children: [{ label: "Review" }, { label: "Review" }],
        },
        {
          label: "Draft",
          children: [{ label: "Draft", children: [{ label: "Draft" }] }],
        },
        { label: "Review" },
      ],
    };

    const { container } = render(BlessMindMap, { props: { root } });

    expect(outline(container.querySelector(".bless-sr > ul")!)).toEqual([root]);
  });
});
