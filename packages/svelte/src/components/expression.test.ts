import { render } from "@testing-library/svelte";
import { describe, expect, it } from "vitest";
import { blessExpressions, defaults, resolveScope } from "../runes/useExpression.svelte";
import BlessAlert from "./BlessAlert.svelte";
import BlessButton from "./BlessButton.svelte";
import BlessForm from "./BlessForm.svelte";
import BlessField from "./BlessField.svelte";
import BlessInput from "./BlessInput.svelte";
import BlessTextarea from "./BlessTextarea.svelte";
import BlessSelect from "./BlessSelect.svelte";
import BlessCheckbox from "./BlessCheckbox.svelte";
import BlessRadio from "./BlessRadio.svelte";
import BlessRadioGroup from "./BlessRadioGroup.svelte";
import BlessSwitch from "./BlessSwitch.svelte";
import BlessCard from "./BlessCard.svelte";

describe("Expression choices", () => {
  it("inherits each value independently without changing the parent", () => {
    const app = resolveScope(defaults, { expression: "narration", expressionMotion: false });
    const section = resolveScope(app, { expression: "composition" });
    expect(resolveScope(section, { expressionMotion: true })).toEqual({
      expression: "composition",
      expressionMotion: true,
    });
    expect(resolveScope(section, { expression: "dialogue" })).toEqual({
      expression: "dialogue",
      expressionMotion: false,
    });
    expect(resolveScope(app, {})).toEqual({ expression: "narration", expressionMotion: false });
    expect(defaults).toEqual({ expression: "continuity", expressionMotion: true });
  });

  const props = { expressionMotion: false };
  const cases = {
    BlessForm: () => render(BlessForm, { props }),
    BlessField: () => render(BlessField, { props }),
    BlessInput: () => render(BlessInput, { props }),
    BlessTextarea: () => render(BlessTextarea, { props }),
    BlessSelect: () => render(BlessSelect, { props: { ...props, options: [] } }),
    BlessCheckbox: () => render(BlessCheckbox, { props }),
    BlessRadio: () => render(BlessRadio, { props: { ...props, value: "choice" } }),
    BlessRadioGroup: () => render(BlessRadioGroup, { props }),
    BlessSwitch: () => render(BlessSwitch, { props }),
    BlessCard: () => render(BlessCard, { props }),
    BlessButton: () => render(BlessButton, { props }),
    BlessAlert: () => render(BlessAlert, { props }),
  };
  for (const [name, mount] of Object.entries(cases)) {
    it(`updates ${name} in place and consumes both Expression props`, async () => {
      const { container, rerender } = mount();
      const root = container.firstElementChild!;
      expect(root.getAttribute("data-bless-expression")).toBe("continuity");
      expect(root.getAttribute("data-expression-motion")).toBe("off");
      for (const expression of blessExpressions) {
        await rerender({ expression, expressionMotion: true });
        expect(container.firstElementChild).toBe(root);
        expect(root.getAttribute("data-bless-expression")).toBe(expression);
        expect(root.getAttribute("data-expression-motion")).toBe("on");
        expect(root.hasAttribute("expression")).toBe(false);
        expect(root.hasAttribute("expressionmotion")).toBe(false);
      }
    });
  }
});
