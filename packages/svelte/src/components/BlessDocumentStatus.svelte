<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessDocState {
    id: string;
    label: string;
    /** when the document reached this state, as text */
    time?: string;
  }

  export interface BlessDocumentStatusLabels {
    title: string;
    done: string;
    current: string;
    next: string;
    move: (state: string) => string;
  }

  export interface BlessDocumentStatusProps extends BlessExpressionOptions {
    /** the states in order */
    states: BlessDocState[];
    /** the id of the state the document is in */
    value?: string;
    /** the document stopped, for example cancelled; the chain ends with this word */
    stopped?: string;
    labels?: Partial<BlessDocumentStatusLabels>;
    class?: string;
    onadvance?: (id: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessDocumentStatus.css";

  let {
    expression,
    expressionMotion,
    states,
    value = $bindable<string | undefined>(undefined),
    stopped,
    labels,
    class: className = "",
    onadvance,
    ...rest
  }: BlessDocumentStatusProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessDocumentStatus");
  const MARK = { done: "✓", current: "●", next: "○" } as const;

  const text = $derived<BlessDocumentStatusLabels>({
    title: "Document status",
    done: "done",
    current: "current state",
    next: "not yet",
    move: (s: string) => `Mark as ${s}`,
    ...(pack() as Partial<BlessDocumentStatusLabels>),
    ...labels,
  });

  const at = $derived(
    Math.max(
      0,
      states.findIndex((s) => s.id === value),
    ),
  );
  const nextState = $derived(stopped ? undefined : states[at + 1]);

  function kind(i: number): "done" | "current" | "next" {
    if (i < at) return "done";
    if (i === at) return "current";
    return "next";
  }

  function advance() {
    if (!nextState) return;
    const nextId = nextState.id;
    value = nextId;
    onadvance?.(nextId);
  }
</script>

<div
  class={["bless-docstate", stopped ? "is-stopped" : "", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <ol class="bless-stagger bless-docstate__chain" aria-label={text.title} role="list">
    {#each states as s, i (s.id)}
      {@const stateKind = kind(i)}
      <li
        class={`bless-docstate__state is-${stateKind}`}
        aria-current={stateKind === "current" ? "step" : undefined}
      >
        <span class="bless-docstate__mark" aria-hidden="true">{MARK[stateKind]}</span>
        <span class="bless-docstate__label">{s.label}</span>
        <span class="bless-sr">, {text[stateKind]}</span>
        {#if s.time && stateKind !== "next"}
          <span class="bless-docstate__time">{s.time}</span>
        {/if}
      </li>
    {/each}
    {#if stopped}
      <li class="bless-docstate__state is-stop">
        <span class="bless-docstate__mark" aria-hidden="true">✕</span>
        <span class="bless-docstate__label">{stopped}</span>
      </li>
    {/if}
  </ol>
  {#if nextState}
    <BlessButton size="sm" onclick={advance}>{text.move(nextState.label)}</BlessButton>
  {/if}
</div>
