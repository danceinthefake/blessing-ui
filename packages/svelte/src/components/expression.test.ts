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
import BlessModal from "./BlessModal.svelte";
import BlessSheet from "./BlessSheet.svelte";
import BlessDrawer from "./BlessDrawer.svelte";
import BlessAlertDialog from "./BlessAlertDialog.svelte";
import BlessActionSheet from "./BlessActionSheet.svelte";
import BlessPopover from "./BlessPopover.svelte";
import BlessTooltip from "./BlessTooltip.svelte";
import BlessDropdownMenu from "./BlessDropdownMenu.svelte";
import BlessContextMenu from "./BlessContextMenu.svelte";
import BlessMenubar from "./BlessMenubar.svelte";
import BlessNavigationMenu from "./BlessNavigationMenu.svelte";
import BlessTabs from "./BlessTabs.svelte";
import BlessBreadcrumb from "./BlessBreadcrumb.svelte";
import BlessPageNav from "./BlessPageNav.svelte";
import BlessBottomTabs from "./BlessBottomTabs.svelte";
import BlessSidebarNav from "./BlessSidebarNav.svelte";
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
    BlessModal: () => render(BlessModal, { props }),
    BlessSheet: () => render(BlessSheet, { props }),
    BlessDrawer: () => render(BlessDrawer, { props }),
    BlessAlertDialog: () => render(BlessAlertDialog, { props: { ...props, title: "Send?" } }),
    BlessActionSheet: () => render(BlessActionSheet, { props: { ...props, actions: [] } }),
    BlessPopover: () => render(BlessPopover, { props }),
    BlessTooltip: () => render(BlessTooltip, { props }),
    BlessDropdownMenu: () => render(BlessDropdownMenu, { props: { ...props, items: [] } }),
    BlessContextMenu: () => render(BlessContextMenu, { props: { ...props, items: [] } }),
    BlessMenubar: () => render(BlessMenubar, { props }),
    BlessNavigationMenu: () => render(BlessNavigationMenu, { props: { ...props, items: [] } }),
    BlessTabs: () =>
      render(BlessTabs, { props: { ...props, tabs: [{ value: "one", label: "One" }] } }),
    BlessBreadcrumb: () => render(BlessBreadcrumb, { props: { ...props, items: [] } }),
    BlessPageNav: () =>
      render(BlessPageNav, { props: { ...props, next: { label: "Next", href: "/next" } } }),
    BlessBottomTabs: () => render(BlessBottomTabs, { props: { ...props, items: [] } }),
    BlessSidebarNav: () => render(BlessSidebarNav, { props: { ...props, items: [] } }),
    BlessCard: () => render(BlessCard, { props }),
    BlessButton: () => render(BlessButton, { props }),
    BlessAlert: () => render(BlessAlert, { props }),
  };
  for (const [name, mount] of Object.entries(cases)) {
    it(`updates ${name} in place and consumes both Expression props`, async () => {
      const { container, rerender } = mount();
      const selector = "[data-bless-expression]";
      const root = container.querySelector(selector)!;
      expect(root.getAttribute("data-bless-expression")).toBe("continuity");
      expect(root.getAttribute("data-expression-motion")).toBe("off");
      for (const expression of blessExpressions) {
        await rerender({ expression, expressionMotion: true });
        expect(container.querySelector(selector)).toBe(root);
        expect(root.getAttribute("data-bless-expression")).toBe(expression);
        expect(root.getAttribute("data-expression-motion")).toBe("on");
        expect(root.hasAttribute("expression")).toBe(false);
        expect(root.hasAttribute("expressionmotion")).toBe(false);
      }
    });
  }
});
