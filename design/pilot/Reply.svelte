<script lang="ts">
  import { tick } from "svelte";
  import BlessAlert from "../../packages/svelte/src/components/BlessAlert.svelte";
  import BlessButton from "../../packages/svelte/src/components/BlessButton.svelte";
  import { useExpression, expressionAttributes } from "./context.ts";
  import type { ExpressionOptions } from "./expression.ts";
  import type { Stage } from "./copy.ts";
  let {
    expression,
    expressionMotion,
    stage,
    status,
    action,
    context,
    reference,
    act,
    pending,
    id,
    decline,
    defer,
  }: ExpressionOptions & {
    stage: Stage;
    status: string;
    action: string;
    context: string;
    reference: string;
    act: () => void;
    pending: boolean;
    id: boolean;
    decline?: () => void;
    defer: () => void;
  } = $props();
  const read = useExpression(() => ({ expression, expressionMotion }));
  const scope = $derived(read());
  const description = $props.id();
  let root: HTMLDivElement;
  let cue: HTMLSpanElement;
  let previous: Stage = "review";
  $effect(() => {
    const next = stage;
    const mode = scope.expression;
    const enabled = scope.expressionMotion;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    if (next === previous) return;
    previous = next;
    if (!enabled || media.matches) return;
    const duration = parseFloat(
      getComputedStyle(root).getPropertyValue(
        pending ? "--bless-cue-feedback" : "--bless-cue-emphasis",
      ),
    );
    if (!duration) return;
    const frames = {
      continuity: [{ transform: "translateY(-20px)" }, { transform: "none" }],
      composition: [{ transform: "scaleX(1.12)" }, { transform: "none" }],
      dialogue: [
        { transform: "scaleX(0)" },
        { transform: "scaleX(0)", offset: 0.5 },
        { transform: "none" },
      ],
      narration: [{ transform: "scaleX(0)" }, { transform: "none" }],
    };
    const animation = cue.animate(frames[mode], { duration, easing: "ease-out" });
    const beat =
      mode === "dialogue"
        ? root
            .querySelector(".primary")
            ?.animate(
              [
                { boxShadow: "none" },
                { boxShadow: "0 0 0 4px var(--line)" },
                { boxShadow: "none" },
              ],
              duration / 2,
            )
        : undefined;
    const cancel = () => {
      animation.cancel();
      beat?.cancel();
    };
    media.addEventListener("change", cancel);
    return () => {
      cancel();
      media.removeEventListener("change", cancel);
    };
  });
  async function choose(callback: () => void) {
    callback();
    await tick();
    root.querySelector("button")?.focus();
  }

  // A held key must not activate the next action when a check becomes a retry.
  function guardActivation(event: KeyboardEvent) {
    if ((event.key === "Enter" || event.key === " ") && (event.repeat || pending)) {
      event.preventDefault();
    }
  }
</script>

<div bind:this={root} class="reply" {...expressionAttributes(scope)}>
  <div class="result">
    <span class="cue" aria-hidden="true" bind:this={cue}></span>
    <BlessAlert {expression} {expressionMotion} live="none" id={description}>
      {#if context || reference}<p>{context} {reference}</p>{/if}
      <p
        role="status"
        aria-atomic="true"
        class:outcome={!pending && stage !== "review"}
        class:error={stage === "failed" || stage === "saveError"}
      >
        {status}
      </p>
    </BlessAlert>
  </div>
  <div class="actions">
    <BlessButton
      {expression}
      {expressionMotion}
      class="primary"
      color="accent"
      loading={pending}
      aria-describedby={description}
      onkeydown={guardActivation}
      onclick={act}
    >
      {action}
    </BlessButton>
    {#if stage === "review"}
      {#if decline}<BlessButton
          {expression}
          {expressionMotion}
          variant="outline"
          onclick={() => decline && choose(decline)}
        >
          {id ? "Tolak dan balas" : "Decline and reply"}
        </BlessButton>{/if}
      <BlessButton {expression} {expressionMotion} variant="ghost" onclick={() => choose(defer)}>
        {id ? "Nanti" : "Later"}
      </BlessButton>
    {/if}
  </div>
</div>
