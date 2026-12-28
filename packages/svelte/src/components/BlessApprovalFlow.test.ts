import { fireEvent, render } from "@testing-library/svelte";
import { expect, it, vi } from "vitest";
import BlessApprovalFlow, { type BlessApprovalStep } from "./BlessApprovalFlow.svelte";

const shift: BlessApprovalStep = {
  id: "shift",
  title: "Shift review",
  approvers: [{ name: "Bayu" }],
};

it("presents a single embedded decision and keeps its note label while typing", async () => {
  const ondecide = vi.fn();
  const { container, getByRole, getByLabelText } = render(BlessApprovalFlow, {
    embedded: true,
    me: "Bayu",
    steps: [shift],
    ondecide,
  });
  expect(container.querySelector(".bless-approval__box")).toBeNull();
  expect(getByRole("status").textContent).toContain("Shift review");
  const field = getByLabelText("A note (optional)");
  await fireEvent.input(field, { target: { value: "  Confirmed.  " } });
  expect(getByLabelText("A note (optional)")).toBe(field);
  await fireEvent.click(getByRole("button", { name: "Approve" }));
  expect(ondecide).toHaveBeenCalledWith("shift", "approved", "Confirmed.");
});

it("keeps the decision note and time after an embedded review", () => {
  const approvers = [
    { name: "Bayu", decision: "approved" as const, note: "Confirmed.", time: "18:00" },
  ];
  const { getByText, queryByRole } = render(BlessApprovalFlow, {
    embedded: true,
    me: "Bayu",
    steps: [{ ...shift, approvers }],
  });
  expect(getByText("“Confirmed.”")).toBeTruthy();
  expect(getByText("18:00")).toBeTruthy();
  expect(queryByRole("button")).toBeNull();
});

it("keeps the full list for standalone, multi-step, group and observer views", async () => {
  const { container, rerender, queryByRole } = render(BlessApprovalFlow, {
    me: "Bayu",
    steps: [shift],
  });
  const boxes = () => container.querySelectorAll(".bless-approval__box");
  expect(boxes()).toHaveLength(1);
  await rerender({ embedded: true, steps: [shift, { ...shift, id: "payroll" }] });
  expect(boxes()).toHaveLength(2);
  await rerender({ steps: [{ ...shift, approvers: [{ name: "Bayu" }, { name: "Rina" }] }] });
  expect(container.querySelectorAll(".bless-approval__name")).toHaveLength(2);
  await rerender({ me: "Rina", steps: [shift] });
  expect(boxes()).toHaveLength(1);
  expect(queryByRole("button")).toBeNull();
});
