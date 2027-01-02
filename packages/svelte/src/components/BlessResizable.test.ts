import { fireEvent, render } from "@testing-library/svelte";
import { expect, it, vi } from "vitest";
import BlessResizable from "./BlessResizable.svelte";

// Each press starts 20 px beside the divider, inside its target.
it.each([
  ["horizontal", "ltr", { clientX: 171, clientY: 100 }, 50.3],
  ["horizontal", "rtl", { clientX: 171, clientY: 100 }, 49.7],
  ["vertical", "ltr", { clientX: 170, clientY: 122 }, 51],
] as const)("moves a %s %s divider by as much as the pointer", async (direction, dir, to, size) => {
  const onchange = vi.fn();
  const { container } = render(BlessResizable, { direction, style: `direction:${dir}`, onchange });
  const root = container.querySelector<HTMLElement>(".bless-resizable")!;
  root.getBoundingClientRect = () => ({ left: 0, top: 0, width: 300, height: 200 }) as DOMRect;
  const handle = container.querySelector<HTMLElement>('[role="separator"]')!;
  handle.setPointerCapture = () => {};
  const send = (type: string, at: { clientX: number; clientY: number }) =>
    fireEvent(handle, new MouseEvent(type, { bubbles: true, ...at }));

  await send("pointerdown", { clientX: 170, clientY: 120 });
  await send("pointermove", to);

  expect(onchange).toHaveBeenLastCalledWith(size);
});
