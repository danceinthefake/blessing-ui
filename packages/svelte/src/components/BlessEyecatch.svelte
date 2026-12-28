<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessEyecatchProps extends BlessExpressionOptions {
    /** the small line over the title, for example "Episode 01" */
    kicker?: string;
    title: string;
    /** the large number in the corner; decoration only */
    num?: string;
    headingLevel?: 1 | 2 | 3;
    /** an accent ground with a dark slash, instead of the reverse */
    accent?: boolean;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  // An anime eyecatch: the title card at a break. A slash of accent wipes across a dark band
  // when the band first scrolls into view. A band that is in view when the page opens shows at
  // once, because an entrance on arrival reads as a flicker.
  import { useAnimateOnScroll } from "../runes/useAnimateOnScroll.svelte";
  import "@blessing-ui/core/styles/components/BlessEyecatch.css";

  let {
    expression,
    expressionMotion,
    kicker,
    title,
    num,
    headingLevel = 2,
    accent = false,
    class: className = "",
    children,
    ...rest
  }: BlessEyecatchProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  let el = $state<HTMLElement | undefined>(undefined);
  const aos = useAnimateOnScroll(() => el);
  let live = $state(false); // the server render shows the slash
  let opener = $state(false);

  $effect(() => {
    if (!el) return;
    opener = el.getBoundingClientRect().top < window.innerHeight;
    live = true;
  });
</script>

<section
  bind:this={el}
  class={[
    "bless-eyecatch",
    accent ? "bless-eyecatch--accent" : "",
    !opener && aos.visible ? "bless-eyecatch--seen" : "",
    live && !opener && !aos.visible ? "bless-eyecatch--wait" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <span class="bless-eyecatch__slash" aria-hidden="true"></span>
  {#if num}
    <span class="bless-eyecatch__num" aria-hidden="true" data-num={num}></span>
  {/if}
  <div class="bless-eyecatch__text">
    {#if kicker}
      <p class="bless-eyecatch__kicker">{kicker}</p>
    {/if}
    <svelte:element this={`h${headingLevel}`} class="bless-eyecatch__title">{title}</svelte:element>
    {@render children?.()}
  </div>
</section>
