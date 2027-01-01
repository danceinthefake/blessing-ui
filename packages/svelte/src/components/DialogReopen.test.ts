import { fireEvent, render } from "@testing-library/svelte";
import { expect, it, vi } from "vitest";
import BlessModal from "./BlessModal.svelte";
import BlessSheet from "./BlessSheet.svelte";

it.each([
  ["Modal", BlessModal],
  ["Sheet", BlessSheet],
] as const)("%s ignores a delayed close event after reopening", async (_, Component) => {
  const onclose = vi.fn();
  const { container, rerender } = render(Component, { open: false, onclose });
  const dialog = container.querySelector("dialog")!;
  dialog.showModal = () => {
    dialog.open = true;
  };
  dialog.close = () => {
    dialog.open = false;
  };

  await rerender({ open: true });
  await rerender({ open: false });
  expect(dialog.open).toBe(false);
  await rerender({ open: true });
  await fireEvent(dialog, new Event("close"));
  expect(dialog.open).toBe(true);
  expect(onclose).not.toHaveBeenCalled();

  dialog.close();
  await fireEvent(dialog, new Event("close"));
  expect(onclose).toHaveBeenCalledOnce();
});
