import { render } from "@testing-library/svelte";
import { tick } from "svelte";
import { afterEach, expect, it, vi } from "vitest";
import BlessCarousel from "./BlessCarousel.svelte";

afterEach(() => vi.unstubAllGlobals());

it("shows page dots only when it has more than one page", async () => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  const { container } = render(BlessCarousel);
  const track = container.querySelector(".bless-carousel__track")!;
  const dots = () => container.querySelectorAll("button.bless-carousel__dot").length;
  const changed = async () => {
    await new Promise((done) => setTimeout(done));
    await tick();
  };

  await tick();
  expect(dots()).toBe(0);
  expect(container.querySelector(".bless-carousel__dots")).toBeNull();

  track.append(...[1, 2, 3].map(() => document.createElement("div")));
  await changed();
  expect(dots()).toBe(3);

  track.replaceChildren();
  await changed();
  expect(dots()).toBe(0);
});
