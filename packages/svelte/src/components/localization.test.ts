import { tick } from "svelte";
import { fromStore, writable } from "svelte/store";
import { fireEvent, render } from "@testing-library/svelte";
import { expect, it } from "vitest";
import { labelsId } from "@blessing-ui/core/locales/id";
import { blessLabelsKey } from "../runes/useLabels.svelte";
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
