<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessSpoilerLabels {
    show: string;
    showAbout: (hint: string) => string;
  }

  export interface BlessSpoilerProps extends BlessExpressionOptions {
    /** what the hidden text is about, for example "the end of episode 41" */
    hint?: string;
    /** a block of text in place of a few words in a line */
    block?: boolean;
    /** the text shows */
    shown?: boolean;
    labels?: Partial<BlessSpoilerLabels>;
    onchange?: (shown: boolean) => void;
    children?: Snippet;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessSpoiler.css";

  let {
    expression,
    expressionMotion,
    hint,
    block = false,
    shown = $bindable(false),
    labels,
    onchange,
    children,
    class: className = "",
    ...rest
  }: BlessSpoilerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSpoiler");
  const text = $derived<BlessSpoilerLabels>({
    show: "Show the spoiler",
    showAbout: (h: string) => `Show the spoiler: ${h}`,
    ...(pack() as Partial<BlessSpoilerLabels>),
    ...labels,
  });

  let root = $state<HTMLElement | undefined>();

  function reveal() {
    shown = true;
    onchange?.(true);
    // the button goes away: put the focus on the text, so the reader does not lose the place
    tick().then(() => root?.focus());
  }
</script>

<svelte:element
  this={block ? "div" : "span"}
  bind:this={root}
  class={["bless-spoiler", shown ? "is-shown" : "", block ? "is-block" : "", className]
    .filter(Boolean)
    .join(" ")}
  tabindex={shown ? -1 : undefined}
  {...rest}
  {...expressionFrame()}
>
  <span class="bless-spoiler__text" aria-hidden={!shown || undefined} inert={!shown || undefined}>
    {@render children?.()}
  </span>{#if !shown}
    <button
      type="button"
      class="bless-spoiler__cover"
      aria-label={hint ? text.showAbout(hint) : text.show}
      onclick={reveal}
    >
      {#if block}
        <span class="bless-spoiler__badge" aria-hidden="true">
          {hint ? text.showAbout(hint) : text.show}
        </span>
      {/if}
    </button>
  {/if}
</svelte:element>
