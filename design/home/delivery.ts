import { choice } from "./view";

export const stories = ["writer", "payroll"] as const;
type Story = (typeof stories)[number];

// The moderator sees the labels. Participant links carry only a case number.
export const outcomes = {
  1: { trial: "late", label: "Receipt arrives" },
  2: { trial: "rejected", label: "Delivery failed" },
  3: { trial: "offline", label: "Still unknown" },
} as const;

export const cases = [1, 2, 3] as const;
export type Trial = (typeof outcomes)[(typeof cases)[number]]["trial"];

export function resultFor(story: Story, key: Story | "case" = story) {
  // Preserve the original outcomes for links created before case selection.
  return choice(key, cases, story === "writer" ? 1 : 2);
}
