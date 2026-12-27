import { blessExpressions } from "../../packages/svelte/src/runes/useExpression.svelte";
import { choice } from "./view";

export type BlockView = ReturnType<typeof readBlockView>;
const scenarios = ["failed", "unknown", "pending"] as const;

// Only the public rehearsal settings travel with a link.
export function readBlockView() {
  const { hash, searchParams } = new URL(location.href);
  const override = (key: string) =>
    blessExpressions.find((mode) => mode === searchParams.get(key));
  return {
    scenario:
      hash === "#timesheet"
        ? ("failed" as const)
        : choice("scenario", scenarios, "failed"),
    section: override("section"),
    Diff: hash === "#chapter" ? override("diff") : undefined,
    Button: hash === "#correction" ? override("button") : undefined,
    ApprovalFlow: hash === "#chapter" ? undefined : override("approval"),
  };
}
