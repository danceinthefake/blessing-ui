<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessDecision = "approved" | "rejected" | "pending";
  export interface BlessApprover {
    name: string;
    avatar?: string;
    decision?: BlessDecision;
    note?: string;
    /** when they decided, as text */
    time?: string;
  }
  export interface BlessApprovalStep {
    id: string;
    title: string;
    approvers: BlessApprover[];
    /** `all` approvers must approve (default), or `any` one is enough */
    rule?: "all" | "any";
  }
  /** The state of a step: one rejection rejects it; the rule decides when it is approved. */
  export function stepState(s: BlessApprovalStep): BlessDecision {
    const ds = s.approvers.map((a) => a.decision ?? "pending");
    if (ds.includes("rejected")) return "rejected";
    const ok =
      s.rule === "any"
        ? ds.includes("approved")
        : ds.length > 0 && ds.every((d) => d === "approved");
    return ok ? "approved" : "pending";
  }

  export interface BlessApprovalFlowLabels extends Record<BlessDecision, string> {
    title: string;
    approve: string;
    reject: string;
    note: string;
    all: string;
    any: string;
    done: string;
    stopped: string;
    waiting: (step: string) => string;
  }

  export interface BlessApprovalFlowProps extends BlessExpressionOptions {
    steps: BlessApprovalStep[];
    /** the name of the reader: if they are a waiting approver of the current step, they get the buttons */
    me?: string;
    /** Let the parent frame a single review for the current reader. Keeps full history for groups. */
    embedded?: boolean;
    labels?: Partial<BlessApprovalFlowLabels>;
    class?: string;
    ondecide?: (stepId: string, decision: "approved" | "rejected", note: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessApprovalFlow.css";

  let {
    expression,
    expressionMotion,
    steps,
    me,
    embedded = false,
    labels,
    class: className = "",
    ondecide,
    ...rest
  }: BlessApprovalFlowProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessApprovalFlow");
  const text = $derived<BlessApprovalFlowLabels>({
    title: "Approval",
    approved: "Approved",
    rejected: "Rejected",
    pending: "Waiting",
    approve: "Approve",
    reject: "Reject",
    note: "A note (optional)",
    all: "All must approve",
    any: "One approval is enough",
    done: "Approved by everyone",
    stopped: "Stopped: a step was rejected",
    waiting: (s: string) => `Waiting for: ${s}`,
    ...(pack() as Partial<BlessApprovalFlowLabels>),
    ...labels,
  });

  const states = $derived(steps.map(stepState));
  const current = $derived(states.findIndex((s) => s !== "approved"));
  const summary = $derived(
    states.includes("rejected")
      ? text.stopped
      : current < 0
        ? text.done
        : text.waiting(steps[current]!.title),
  );
  const canDecide = $derived.by(() => {
    const s = steps[current];
    return (
      !!me &&
      !!s &&
      states[current] === "pending" &&
      s.approvers.some((a) => a.name === me && (a.decision ?? "pending") === "pending")
    );
  });

  const reviewer = $derived.by(() => {
    if (!embedded || !me || steps.length !== 1) return;
    const people = steps[0]!.approvers;
    if (people.length !== 1 || people[0]!.name !== me) return;
    return people[0];
  });
  let note = $state("");

  function decide(d: "approved" | "rejected") {
    ondecide?.(steps[current]!.id, d, note.trim());
    note = "";
  }

  const MARK: Record<BlessDecision, string> = { approved: "✓", rejected: "✕", pending: "…" };
</script>

{#snippet actions()}
  <div class="bless-approval__act">
    <label class="bless-approval__label">
      {#if reviewer}<span>{text.note}</span>{/if}
      <textarea
        bind:value={note}
        class="bless-approval__field"
        rows="2"
        aria-label={reviewer ? undefined : text.note}
        placeholder={reviewer ? undefined : text.note}></textarea>
    </label>
    <div class="bless-approval__buttons">
      <BlessButton
        size={reviewer ? "md" : "sm"}
        color={reviewer ? "accent" : "text"}
        onclick={() => decide("approved")}
      >
        {text.approve}
      </BlessButton>
      <BlessButton
        size={reviewer ? "md" : "sm"}
        variant="outline"
        color={reviewer ? "text" : "danger"}
        onclick={() => decide("rejected")}
      >
        {text.reject}
      </BlessButton>
    </div>
  </div>
{/snippet}

<section
  class:bless-approval--embedded={!!reviewer}
  class={["bless-approval", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <p class="bless-approval__summary" role="status">{summary}</p>
  {#if reviewer}
    {#if canDecide}
      {@render actions()}
    {:else}
      {#if reviewer.note}<div class="bless-approval__note">“{reviewer.note}”</div>{/if}
      {#if reviewer.time}<span class="bless-approval__time">{reviewer.time}</span>{/if}
    {/if}
  {:else}
    <ol class="bless-stagger bless-approval__steps">
      {#each steps as s, i (s.id)}
        {@const state = states[i]!}
        <li
          class={["bless-approval__step", `is-${state}`, i === current ? "is-current" : ""]
            .filter(Boolean)
            .join(" ")}
          aria-current={i === current ? "step" : undefined}
        >
          <div class="bless-approval__box">
            <div class="bless-approval__head">
              <span class="bless-approval__mark" aria-hidden="true">{MARK[state]}</span>
              <strong>{s.title}</strong>
              <span class="bless-approval__state">{text[state]}</span>
              <span class="bless-approval__rule">{s.rule === "any" ? text.any : text.all}</span>
            </div>
            <ul class="bless-approval__people">
              {#each s.approvers as a (a.name)}
                <li class={`is-${a.decision ?? "pending"}`}>
                  <BlessAvatar name={a.name} src={a.avatar} alt="" size="xs" />
                  <span class="bless-approval__name">{a.name}</span>
                  <span class="bless-approval__decision">{text[a.decision ?? "pending"]}</span>
                  {#if a.time}
                    <span class="bless-approval__time">{a.time}</span>
                  {/if}
                  {#if a.note}
                    <div class="bless-approval__note">“{a.note}”</div>
                  {/if}
                </li>
              {/each}
            </ul>
            {#if i === current && canDecide}
              {@render actions()}
            {/if}
          </div>
        </li>
      {/each}
    </ol>
  {/if}
</section>
