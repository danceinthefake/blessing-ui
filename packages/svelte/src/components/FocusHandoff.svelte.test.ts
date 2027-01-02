import { fireEvent, render } from "@testing-library/svelte";
import { createRawSnippet, tick } from "svelte";
import { afterEach, expect, it, vi } from "vitest";
import BlessFileBrowser from "./BlessFileBrowser.svelte";
import BlessLayout from "./BlessLayout.svelte";
import BlessStage from "./BlessStage.svelte";
import BlessSteps from "./BlessSteps.svelte";

const snippet = (html: string) => createRawSnippet(() => ({ render: () => html }));
const narrow = () =>
  vi.stubGlobal("matchMedia", () => ({
    matches: true,
    addEventListener() {},
    removeEventListener() {},
  }));
// the components move focus one tick after the DOM update
const settle = () => new Promise((done) => setTimeout(done));

function outside() {
  const field = document.body.appendChild(document.createElement("input"));
  field.className = "outside";
  return field;
}

afterEach(() => {
  vi.unstubAllGlobals();
  document.querySelectorAll(".outside").forEach((el) => el.remove());
});

it("Layout focuses a drawer whose only control cannot take focus", async () => {
  narrow();
  const { container, rerender } = render(BlessLayout, {
    left: false,
    leftSlot: snippet("<button disabled>Soon</button>"),
  });
  await rerender({ left: true });
  await settle();
  const drawer = container.querySelector<HTMLElement>(".bless-layout__drawer--left")!;
  expect(document.activeElement).toBe(drawer);
  await fireEvent.keyDown(drawer, { key: "Escape" });
  expect(drawer.inert).toBe(true);
});

it("Layout frees the page when the app removes the slot of an open drawer", async () => {
  narrow();
  const { container, rerender } = render(BlessLayout, {
    left: false,
    header: snippet("<button>Menu</button>"),
    leftSlot: snippet("<a href='#a'>First</a>"),
  });
  await settle();
  const menu = container.querySelector<HTMLElement>(".bless-layout__header button")!;
  menu.focus();
  await rerender({ left: true });
  await settle();
  await rerender({ leftSlot: undefined });
  await settle();
  expect(container.querySelector<HTMLElement>(".bless-layout__page")!.inert).toBeFalsy();
  expect(container.querySelector(".bless-layout__backdrop")).toBeNull();
  expect(document.activeElement).toBe(menu);
});

it("Stage focuses a drawer whose only control cannot take focus", async () => {
  narrow();
  const { container } = render(BlessStage, {
    sidebar: snippet("<button disabled>Soon</button>"),
  });
  await tick();
  const toggle = container.querySelector<HTMLElement>(".bless-stage__toggle")!;
  toggle.focus();
  await fireEvent.click(toggle);
  await settle();
  expect(document.activeElement).toBe(container.querySelector(".bless-stage__side"));
});

const steps = [{ label: "Cart" }, { label: "Address" }, { label: "Pay" }];

it("Steps keeps focus on the chosen step", async () => {
  const { container } = render(BlessSteps, { steps, value: 2, clickable: true });
  const button = container.querySelector("button")!;
  button.focus();
  await fireEvent.click(button);
  await settle();
  expect(document.activeElement).toBe(container.querySelector('[aria-current="step"]'));
});

it("Steps leaves focus where onselect puts it", async () => {
  const field = outside();
  const { container } = render(BlessSteps, {
    steps,
    value: 2,
    clickable: true,
    onselect: () => field.focus(),
  });
  const button = container.querySelector("button")!;
  button.focus();
  await fireEvent.click(button);
  await settle();
  expect(document.activeElement).toBe(field);
});

it("FileBrowser follows a folder that changes inside the same arrays", async () => {
  const items = $state([{ id: "a", name: "Art", folder: true }]);
  const path = $state([{ id: "root", label: "Home" }]);
  const { container } = render(BlessFileBrowser, { items, path });
  container.querySelector<HTMLElement>(".bless-files__tile")!.focus();

  items.splice(0, items.length, { id: "b", name: "Sketch", folder: true });
  path.push({ id: "a", label: "Art" });
  await settle();

  const tile = container.querySelector(".bless-files__tile");
  expect(tile?.textContent).toContain("Sketch");
  expect(document.activeElement).toBe(tile);
});

it("FileBrowser leaves focus where the app puts it", async () => {
  const field = outside();
  const { container, rerender } = render(BlessFileBrowser, {
    items: [{ id: "a", name: "Art", folder: true }],
  });
  container.querySelector<HTMLElement>(".bless-files__tile")!.focus();

  const update = rerender({ items: [{ id: "b", name: "Sketch", folder: true }] });
  field.focus();
  await update;
  await settle();

  expect(document.activeElement).toBe(field);
});
