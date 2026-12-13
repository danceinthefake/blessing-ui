<script module lang="ts">
  import type { Snippet } from "svelte";
  import type { BlessStep } from "./BlessSteps.svelte";

  export interface BlessStepperLabels {
    next: string;
    prev: string;
    finish: string;
  }

  export interface BlessStepperProps {
    steps: BlessStep[];
    orientation?: "horizontal" | "vertical";
    linear?: boolean;
    labels?: Partial<BlessStepperLabels>;
    current?: number;
    class?: string;
    onfinish?: () => void;
    children?: Snippet<
      [{ step: BlessStep | undefined; index: number; next: () => void; prev: () => void; last: boolean }]
    >;
    actions?: Snippet<
      [{ next: () => void; prev: () => void; index: number; last: boolean }]
    >;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessStepper.css";
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessSteps from "./BlessSteps.svelte";

  let {
    steps,
    orientation = "horizontal",
    linear = true,
    labels,
    current = $bindable(0),
    class: className = "",
    onfinish,
    children,
    actions,
    ...rest
  }: BlessStepperProps = $props();

  const pack = useLabelPack("BlessStepper");
  const L = $derived({
    next: "Next",
    prev: "Back",
    finish: "Finish",
    ...(pack() as object),
    ...labels,
  });

  let panel = $state<HTMLElement | undefined>();

  const isLast = $derived(current >= steps.length - 1);
  const step = $derived(steps[current]);

  function next() {
    if (isLast) onfinish?.();
    else current++;
  }

  function prev() {
    if (current > 0) current--;
  }

  $effect(() => {
    void current;
    void tick().then(() => {
      const el = panel;
      if (!el) return;
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animation = "";
      el.focus();
    });
  });
</script>

<div class={["bless-stepper", `bless-stepper--${orientation}`, className].filter(Boolean).join(" ")} {...rest}>
  <BlessSteps
    bind:value={current}
    {steps}
    {orientation}
    clickable={linear ? true : "all"}
    class="bless-stepper__head"
  />
  <div
    bind:this={panel}
    class="bless-stepper__panel"
    role="group"
    tabindex="-1"
    aria-label={step?.label}
  >
    {#if children}
      {@render children({ step, index: current, next, prev, last: isLast })}
    {/if}
  </div>
  <div class="bless-stepper__actions">
    {#if actions}
      {@render actions({ next, prev, index: current, last: isLast })}
    {:else}
      <BlessButton variant="outline" size="sm" disabled={current === 0} onclick={prev}>{L.prev}</BlessButton>
      <BlessButton size="sm" onclick={next}>{isLast ? L.finish : L.next}</BlessButton>
    {/if}
  </div>
</div>