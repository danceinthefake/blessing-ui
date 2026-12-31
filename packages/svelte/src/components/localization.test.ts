import { tick } from "svelte";
import { fromStore, writable } from "svelte/store";
import { fireEvent, render } from "@testing-library/svelte";
import { expect, it } from "vitest";
import { labelsId } from "@blessing-ui/core/locales/id";
import { blessLabelsKey } from "../runes/useLabels.svelte";
import BlessDiff from "./BlessDiff.svelte";
import BlessJsonViewer from "./BlessJsonViewer.svelte";
import BlessPasswordInput from "./BlessPasswordInput.svelte";
import BlessPasswordMeter from "./BlessPasswordMeter.svelte";

const context = new Map([[blessLabelsKey, labelsId]]);

it("keeps the nested meter and its accessible name in the language of the input", async () => {
  const { container, getByRole } = render(BlessPasswordInput, { context, props: { meter: true } });
  const input = container.querySelector("input")!;
  expect(getByRole("meter", { name: "Kekuatan kata sandi: belum diisi" })).toBeTruthy();
  for (const [value, label] of [
    ["a", "Lemah"],
    ["Ab1", "Cukup"],
    ["Ab1!", "Baik"],
    ["Abcd123!", "Kuat"],
  ]) {
    await fireEvent.input(input, { target: { value } });
    expect(getByRole("meter", { name: "Kekuatan kata sandi: " + label })).toBeTruthy();
    expect(container.querySelector("[aria-live]")?.textContent).toBe(label);
  }
  await fireEvent.click(getByRole("button", { name: "Tampilkan kata sandi" }));
  expect(input.type).toBe("text");
  expect(input.value).toBe("Abcd123!");
});

it("translates the default rules and keeps explicit rule, state and level overrides", async () => {
  const { getByRole, container, rerender } = render(BlessPasswordMeter, {
    context,
    props: { value: "Ab1", showRules: true },
  });
  expect(container.textContent).toMatch(/Minimal 8 karakter\s*belum terpenuhi/);
  expect(container.textContent).toMatch(/Huruf besar dan kecil\s*terpenuhi/);
  await rerender({
    rules: [{ label: "Custom", test: () => true }],
    labels: ["OK"],
    ruleState: ["yes", "no"],
  });
  expect(container.textContent).toMatch(/Custom\s*yes/);
  expect(getByRole("meter", { name: "Kekuatan kata sandi: OK" })).toBeTruthy();
});

it("updates the strength and rules without losing the value when the pack changes", async () => {
  const language = writable(false);
  const indonesian = fromStore(language);
  const { getByRole, container } = render(BlessPasswordMeter, {
    context: new Map([[blessLabelsKey, () => (indonesian.current ? labelsId : {})]]),
    props: { value: "Abcdef12", showRules: true },
  });
  const meter = getByRole("meter", { name: "Password strength: Good" });
  language.set(true);
  await tick();
  expect(getByRole("meter", { name: "Kekuatan kata sandi: Baik" })).toBe(meter);
  expect(container.textContent).toContain("Satu simbol");
});

it("keeps JSON keys and values intact and counts omissions separately at each depth", () => {
  const { container, getByText } = render(BlessJsonViewer, {
    context,
    props: {
      value: { more: ["root", 2, 3, 4], count: 2, last: 3 },
      limit: 2,
      openDepth: 2,
      labels: { root: "response" },
    },
  });
  expect(container.textContent).toContain("response: {3}");
  expect(container.textContent).toContain("more: [4]");
  expect(container.textContent).toContain('0: "root"');
  expect(getByText("… 2 item lainnya").closest("button")?.disabled).toBe(true);
  expect(getByText("… 1 item lainnya").closest("button")?.disabled).toBe(true);
});

it("translates only ancestor references and honors a local omission formatter", () => {
  const value: Record<string, unknown> = {};
  value.self = value;
  value.other = 1;
  const { container } = render(BlessJsonViewer, {
    context,
    props: { value, limit: 1, labels: { more: (count: number) => `+${count}` } },
  });
  expect(container.textContent).toContain("akar: {2}");
  expect(container.textContent).toContain("self: [referensi melingkar]");
  expect(container.textContent).toContain("+1");
});

it("names changes once and keeps focus in the comparison when context opens", async () => {
  const { getByRole, getByText, container, rerender } = render(BlessDiff, {
    context,
    props: { a: "old\nx\ny", b: "new\nx\ny", context: 0, lineNumbers: false },
  });
  expect(getByText("1 baris ditambahkan, 1 baris dihapus")).toBeTruthy();
  expect(getByRole("cell", { name: "ditambahkan" })).toBeTruthy();
  expect(getByRole("cell", { name: "dihapus" })).toBeTruthy();
  expect(container.querySelector("[colspan]")?.getAttribute("colspan")).toBe("2");
  await rerender({ mode: "split", labelA: "Original", labels: { after: "Revision" } });
  expect(getByRole("columnheader", { name: "Original" })).toBeTruthy();
  expect(getByRole("columnheader", { name: "Revision" })).toBeTruthy();
  expect(getByRole("cell", { name: "ditambahkan: new" })).toBeTruthy();
  const button = getByRole("button", { name: "Tampilkan 2 baris yang tidak berubah" });
  button.focus();
  await fireEvent.click(button);
  expect(document.activeElement).toBe(getByRole("region", { name: "Perubahan" }));
  expect(container.textContent).toContain("x");
});

it("formats singular and plural changes and lets the local summary override defaults", async () => {
  const { getByText, rerender } = render(BlessDiff, { props: { a: "", b: "first" } });
  expect(getByText("1 line added, 0 removed")).toBeTruthy();
  await rerender({ b: "first\nsecond" });
  expect(getByText("2 lines added, 0 removed")).toBeTruthy();
  await rerender({
    labels: { summary: (added: number, removed: number) => `Delta ${added - removed}` },
  });
  expect(getByText("Delta 2")).toBeTruthy();
});
