<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessScene {
    id: string;
    name: string;
    /** an emoji or a short text */
    icon?: string;
    /** what it does, for example "3 lights off, door locked" */
    description?: string;
  }

  export interface BlessSceneButtonsLabels {
    title: string;
    started: (name: string) => string;
  }

  export interface BlessSceneButtonsProps extends BlessExpressionOptions {
    scenes: BlessScene[];
    /** the id of the scene that runs now */
    value?: string;
    labels?: Partial<BlessSceneButtonsLabels>;
    onrun?: (id: string) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessSceneButtons.css";

  let {
    expression,
    expressionMotion,
    scenes,
    value = $bindable<string | undefined>(undefined),
    labels,
    onrun,
    class: className = "",
    ...rest
  }: BlessSceneButtonsProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSceneButtons");
  const text = $derived<BlessSceneButtonsLabels>({
    title: "Scenes",
    started: (name: string) => `${name} is on.`,
    ...(pack() as Partial<BlessSceneButtonsLabels>),
    ...labels,
  });

  let said = $state("");

  function run(scene: BlessScene) {
    value = scene.id;
    said = text.started(scene.name);
    onrun?.(scene.id);
  }
</script>

<div
  class={["bless-scenes", className].filter(Boolean).join(" ")}
  role="group"
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  {#each scenes as scene (scene.id)}
    <button
      type="button"
      class="bless-scenes__scene"
      aria-pressed={value === scene.id}
      onclick={() => run(scene)}
    >
      {#if scene.icon}
        <span class="bless-scenes__icon" aria-hidden="true">{scene.icon}</span>
      {/if}
      <span class="bless-scenes__name">{scene.name}</span>
      {#if scene.description}
        <span class="bless-scenes__desc">{scene.description}</span>
      {/if}
    </button>
  {/each}
  <span class="bless-sr" role="status">{said}</span>
</div>
