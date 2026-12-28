<script lang="ts">
  import {
    useExpression,
    type BlessExpression,
  } from "../../packages/svelte/src/runes/useExpression.svelte";
  let {
    expression,
    sequence,
    read,
    reduced,
    slow,
  }: {
    expression: BlessExpression;
    sequence: number;
    read: boolean;
    reduced: boolean;
    slow: boolean;
  } = $props();
  let override = $state<boolean | undefined>();
  const scope = useExpression(() => ({ expression, expressionMotion: override }));
  const enabled = $derived(scope().expressionMotion && !reduced);
  const captions = {
    continuity: "One marker follows the reading path.",
    composition: "The frame closes around the new state.",
    dialogue: "The request speaks first, then the reply.",
    narration: "A line follows the changed phrase.",
  };
  const stillCaptions = {
    continuity: "The marker shows your place on the track.",
    composition: "The frame holds the reading status.",
    dialogue: "The reply sits beside the question.",
    narration: "The line marks the current phrase.",
  };
  let stage: HTMLDivElement;
  const duration = $derived((expression === "continuity" ? 140 : 240) * (slow ? 4 : 1));
  let last = 0;
  // A new action cancels the previous cue. Preference changes never replay a past action.
  $effect(() => {
    const active = enabled;
    const revision = sequence;
    const lengthMs = duration;
    if (last === revision) return;
    last = revision;
    if (!active) return;
    const animations: Animation[] = [];
    function cue(selector: string, frames: Keyframe[], length = lengthMs, delay = 0) {
      const node = stage.querySelector(selector)!;
      animations.push(
        node.animate(frames, { duration: length, delay, easing: "cubic-bezier(.2,.8,.2,1)" }),
      );
    }
    switch (expression) {
      case "composition":
        for (const side of ["left", "right"])
          cue("." + side, [
            { transform: "translateX(" + (side === "left" ? -16 : 16) + "px)" },
            { transform: "translateX(0)" },
          ]);
        break;
      case "dialogue":
        cue(
          ".question",
          [
            { transform: "translateY(0)" },
            { transform: "translateY(-6px)" },
            { transform: "translateY(0)" },
          ],
          lengthMs / 2,
        );
        cue(
          ".answer",
          [
            { transform: "translateY(0)" },
            { transform: "translateY(-6px)" },
            { transform: "translateY(0)" },
          ],
          lengthMs / 2,
          lengthMs / 2,
        );
        break;
      case "narration":
        cue(".stroke", [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }]);
        break;
    }
    return () => animations.forEach((animation) => animation.cancel());
  });
</script>

<section
  class="sample"
  data-mode={expression}
  data-enabled={enabled}
  style:--cue-time={duration + "ms"}
>
  <header>
    <h2>{expression}</h2>
    <select data-local-state aria-label={expression + " animation"} bind:value={override}>
      <option value={undefined}>Inherit</option>
      <option value={true}>On</option>
      <option value={false}>Off</option>
    </select>
  </header>
  <div class="caption">
    <span>{enabled ? captions[expression] : stillCaptions[expression]}</span><strong>
      {enabled ? duration + " ms" : "Off"}
    </strong>
  </div>
  <div class="stage" bind:this={stage} aria-hidden="true">
    {#if expression === "continuity"}
      <div class="track"><span class="dot-marker" class:read></span></div>
    {:else if expression === "composition"}
      <span class="left"></span><span class="right"></span>
    {:else if expression === "dialogue"}
      <span class="question">Read?</span>
    {/if}
    <span class="answer">
      {read ? "Read this session" : "Still to read"}{#if expression === "narration"}<span
          class="stroke"
        ></span>{/if}
    </span>
  </div>
</section>

<style>
  .sample {
    padding: 20px 24px;
    background: var(--panel);
    border-radius: 20px;
  }
  header,
  .caption,
  .stage {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  header,
  .caption {
    justify-content: space-between;
    flex-wrap: wrap;
  }
  h2 {
    font: normal 1.75rem/1.2 var(--serif);
    letter-spacing: -0.04em;
    text-transform: capitalize;
  }
  select {
    min-height: 44px;
    border: 1px solid var(--edge-color);
    border-radius: 12px;
    padding: 8px 12px;
    font-size: 0.875rem;
    font-weight: 600;
  }
  .stage {
    min-height: 96px;
    position: relative;
    justify-content: center;
    flex-wrap: wrap;
    align-content: center;
    margin-top: 8px;
    font-weight: 650;
  }
  .caption {
    margin-top: 8px;
    font-size: 0.8125rem;
    color: var(--secondary);
    gap: 4px 12px;
  }
  strong {
    color: var(--pink);
  }
  [data-mode="continuity"] .answer {
    min-width: min(100%, var(--status-width));
  }
  .track {
    width: 96px;
    height: 4px;
    position: relative;
    background: var(--edge-color);
    border-radius: 4px;
  }
  .dot-marker {
    transition: none;
    position: absolute;
    inset: -6px auto auto 0;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--pink);
    box-shadow: 0 0 0 4px var(--panel);
  }
  .dot-marker.read {
    transform: translateX(80px);
  }
  /* Native transitions reverse from the current position on a second click. */
  @media (prefers-reduced-motion: no-preference) {
    [data-enabled="true"] .dot-marker {
      transition: transform var(--cue-time) cubic-bezier(0.2, 0.8, 0.2, 1);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .dot-marker {
      transition: none;
    }
  }
  .left,
  .right {
    position: absolute;
    top: 16px;
    bottom: 16px;
    width: 20px;
    border: 3px solid var(--pink);
  }
  .left {
    left: 8%;
    border-right: 0;
  }
  .right {
    right: 8%;
    border-left: 0;
  }
  [data-mode="composition"] .answer {
    max-width: 65%;
    text-align: center;
  }
  .question,
  [data-mode="dialogue"] .answer {
    background: var(--canvas);
    padding: 8px 12px;
    border-radius: 16px 16px 16px 0;
  }
  [data-mode="dialogue"] .answer {
    min-width: min(100%, calc(var(--status-width) + 24px));
    text-align: center;
    background: var(--pink);
    color: var(--action-label, white);
    border-radius: 16px 16px 0 16px;
  }
  [data-mode="narration"] .answer {
    position: relative;
    font: normal 1.5rem/1.4 var(--serif);
  }
  .stroke {
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 100%;
    height: 4px;
    background: var(--pink);
    transform-origin: left;
    clip-path: polygon(0 30%, 100% 0, 93% 65%, 4% 100%);
  }
  @media (max-width: 600px) {
    .sample {
      padding: 16px;
    }
    h2 {
      font-size: 1.5rem;
    }
  }
</style>
