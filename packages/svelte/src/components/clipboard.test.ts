import { fireEvent, render, waitFor } from "@testing-library/svelte";
import { afterEach, expect, it, vi } from "vitest";
import BlessApiKeyField from "./BlessApiKeyField.svelte";
import BlessArtifactPanel from "./BlessArtifactPanel.svelte";
import BlessShareAccess from "./BlessShareAccess.svelte";
import BlessCopyButton from "./BlessCopyButton.svelte";
import BlessCodeBlock from "./BlessCodeBlock.svelte";

afterEach(() => {
  vi.unstubAllGlobals();
  Reflect.deleteProperty(document, "execCommand");
});

function clipboard() {
  const writeText = vi.fn().mockRejectedValue(new Error("blocked"));
  const fallback = vi.fn().mockReturnValue(false);
  vi.stubGlobal("navigator", Object.assign(Object.create(navigator), { clipboard: { writeText } }));
  document.execCommand = fallback;
  return { writeText, fallback };
}

it("confirms only a successful write, restores focus and permits a retry", async () => {
  const { fallback } = clipboard();
  const oncopy = vi.fn();
  const { getByRole, queryByRole } = render(BlessCopyButton, { value: "chapter", oncopy });
  const trigger = getByRole("button");
  trigger.focus();
  await fireEvent.click(trigger);
  expect(oncopy).not.toHaveBeenCalled();
  expect(getByRole("alert").textContent).toContain("Try again");
  expect(document.activeElement).toBe(trigger);
  fallback.mockReturnValue(true);
  await fireEvent.click(trigger);
  expect(queryByRole("alert")).toBeNull();
  expect(oncopy).toHaveBeenCalledWith("chapter");
  expect(getByRole("status").textContent).toContain("Copied");
  expect(document.activeElement).toBe(trigger);
});

it("never reveals the key on failure", async () => {
  const { fallback } = clipboard();
  fallback.mockImplementation(() => {
    throw new Error("not supported");
  });
  const value = "sk_live_privatekey1234";
  const oncopy = vi.fn();
  const { container, getByRole } = render(BlessApiKeyField, { value, oncopy });
  await fireEvent.click(getByRole("button", { name: "Copy" }));
  expect(getByRole("alert").textContent).toContain("Try again");
  expect(container.textContent).not.toContain(value);
  expect(document.querySelector("textarea")).toBeNull();
  expect(oncopy).not.toHaveBeenCalled();
});

it("lets the reader select the exact source without copying line numbers or requesting access again", async () => {
  const { writeText } = clipboard();
  const code = "first\n  second\n";
  const { getByRole } = render(BlessCodeBlock, { code, lineNumbers: true });
  await fireEvent.click(getByRole("button"));
  await fireEvent.click(getByRole("button", { name: "Select code" }));
  const field = getByRole("textbox") as HTMLTextAreaElement;
  expect(field.value.slice(field.selectionStart, field.selectionEnd)).toBe(code);
  expect(document.activeElement).toBe(field);
  expect(writeText).toHaveBeenCalledTimes(1);
});

it("ignores a delayed write after switching away and back", async () => {
  const { writeText } = clipboard();
  let release!: () => void;
  writeText.mockReturnValue(new Promise<void>((done) => (release = done)));
  const oncopy = vi.fn();
  const { getByRole, rerender } = render(BlessCopyButton, { value: "first", oncopy });
  await fireEvent.click(getByRole("button"));
  await fireEvent.click(getByRole("button"));
  expect(writeText).toHaveBeenCalledTimes(1);
  await rerender({ value: "second" });
  await rerender({ value: "first" });
  release();
  await waitFor(() => expect(getByRole("button").textContent?.trim()).toBe("Copy"));
  expect(oncopy).not.toHaveBeenCalled();
});

it("reports a rejected document copy and clears it on a version change", async () => {
  clipboard();
  const { getByRole, queryByRole } = render(BlessArtifactPanel, {
    title: "Draft",
    versions: ["first", "second"],
  });
  await fireEvent.click(getByRole("button", { name: "Copy" }));
  expect(getByRole("alert").textContent).toContain("Try again");
  expect(getByRole("status").textContent).toBe("");
  await fireEvent.click(getByRole("button", { name: "Older version" }));
  expect(queryByRole("alert")).toBeNull();
});

it("reports a rejected link copy without disclosing the private URL", async () => {
  const { fallback } = clipboard();
  const link = "https://example.test/private";
  const { getByRole, queryByRole, container } = render(BlessShareAccess, { link });
  const trigger = getByRole("button", { name: "Copy link" });
  await fireEvent.click(trigger);
  expect(getByRole("alert").textContent).toContain("Try again");
  expect(container.textContent).not.toContain(link);
  fallback.mockReturnValue(true);
  await fireEvent.click(trigger);
  expect(queryByRole("alert")).toBeNull();
  expect(getByRole("status").textContent).toContain("Link copied");
});
