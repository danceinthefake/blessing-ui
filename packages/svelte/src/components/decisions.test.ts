import { fireEvent, render } from "@testing-library/svelte";
import { tick } from "svelte";
import { expect, it, vi } from "vitest";
import BlessCsvImport from "./BlessCsvImport.svelte";
import BlessForm from "./BlessForm.svelte";
import BlessPlaceSearch from "./BlessPlaceSearch.svelte";

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((done) => (resolve = done));
  return { promise, resolve };
}

it.each([{ value: "old" }, { issues: [{ message: "old" }] }])(
  "reset withdraws a pending validation (%j)",
  async (result) => {
    const check = deferred<typeof result>();
    const onsubmit = vi.fn();
    const oninvalid = vi.fn();
    const { container } = render(BlessForm, {
      schema: { "~standard": { validate: () => check.promise } },
      onsubmit,
      oninvalid,
    });
    const form = container.querySelector("form")!;
    await fireEvent.submit(form);
    form.reset();
    check.resolve(result);
    await tick();
    expect(onsubmit).not.toHaveBeenCalled();
    expect(oninvalid).not.toHaveBeenCalled();
  },
);

it("only the latest file can supply preview and import rows", async () => {
  const first = deferred<string>();
  const onimport = vi.fn();
  const { getByLabelText, getByRole, queryByRole } = render(BlessCsvImport, {
    fields: [{ key: "sku", label: "SKU" }],
    onimport,
  });
  const input = getByLabelText("CSV file");
  const choose = (text: () => Promise<string>) =>
    fireEvent.change(input, { target: { files: [{ text }] } });
  await choose(async () => "sku\noriginal");
  await choose(() => first.promise);
  expect(queryByRole("button")).toBeNull();
  await choose(async () => "sku\nlatest");
  first.resolve("sku\nold");
  await tick();
  expect(getByRole("cell").textContent).toBe("latest");
  await fireEvent.click(getByRole("button"));
  expect(onimport).toHaveBeenCalledWith([{ sku: "latest" }]);
});

it("a new query immediately retires old places before the debounce fires", async () => {
  vi.useFakeTimers();
  try {
    const onchange = vi.fn();
    const { getByRole } = render(BlessPlaceSearch, {
      search: async (name: string) => [{ id: name, name }],
      delay: 100,
      onchange,
    });
    const input = getByRole("combobox");
    const type = (value: string) => fireEvent.input(input, { target: { value } });
    const select = async () => {
      await fireEvent.keyDown(input, { key: "ArrowDown" });
      await fireEvent.keyDown(input, { key: "Enter" });
    };
    await type("Kopi");
    await vi.advanceTimersByTimeAsync(100);
    expect(getByRole("option").textContent).toContain("Kopi");
    await type("Studio");
    await select();
    expect(onchange).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(100);
    await select();
    expect(onchange).toHaveBeenCalledWith({ id: "Studio", name: "Studio" });
  } finally {
    vi.useRealTimers();
  }
});

it("resubmitting supersedes the pending result", async () => {
  const first = deferred<{ value: string }>();
  const validate = vi.fn().mockReturnValueOnce(first.promise).mockReturnValue({ value: "new" });
  const onsubmit = vi.fn();
  const { container } = render(BlessForm, { schema: { "~standard": { validate } }, onsubmit });
  const form = container.querySelector("form")!;
  await fireEvent.submit(form);
  await fireEvent.submit(form);
  first.resolve({ value: "old" });
  await tick();
  expect(onsubmit.mock.calls.map((call) => call[2])).toEqual(["new"]);
});

it("a paste replaces a pending file and an unreadable replacement clears the preview", async () => {
  const first = deferred<string>();
  const { component, getByLabelText, getByRole, queryByRole } = render(BlessCsvImport, {
    fields: [{ key: "sku", label: "SKU" }],
  });
  const input = getByLabelText("CSV file");
  const choose = (text: () => Promise<string>) =>
    fireEvent.change(input, { target: { files: [{ text }] } });
  await choose(() => first.promise);
  component.loadText("sku\npasted");
  first.resolve("sku\nwrong");
  await tick();
  expect(getByRole("cell").textContent).toBe("pasted");
  await choose(async () => {
    throw new Error("unreadable");
  });
  expect(getByRole("alert").textContent).toContain("Choose");
  expect(queryByRole("button")).toBeNull();
});

it("a result arriving during the next debounce cannot reopen the old query", async () => {
  vi.useFakeTimers();
  try {
    const first = deferred<{ id: string; name: string }[]>();
    const { getByRole, queryByRole } = render(BlessPlaceSearch, { search: () => first.promise });
    const input = getByRole("combobox");
    await fireEvent.input(input, { target: { value: "old" } });
    await vi.advanceTimersByTimeAsync(250);
    await fireEvent.input(input, { target: { value: "next" } });
    first.resolve([{ id: "old", name: "old" }]);
    await tick();
    expect(queryByRole("option")).toBeNull();
  } finally {
    vi.useRealTimers();
  }
});
