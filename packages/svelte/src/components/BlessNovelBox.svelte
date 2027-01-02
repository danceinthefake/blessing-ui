<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessNovelBoxLabels {
    next: string;
    skip: string;
  }

  export interface BlessNovelBoxProps extends BlessExpressionOptions {
    name?: string;
    avatar?: string;
    emblem?: boolean;
    text?: string;
    speed?: number;
    instant?: boolean;
    more?: boolean;
    interactive?: boolean;
    labels?: Partial<BlessNovelBoxLabels>;
    class?: string;
    portrait?: Snippet;
    nameSlot?: Snippet;
    children?: Snippet;
    ondone?: () => void;
    onnext?: () => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { reducedMotion } from "../runes/useMedia.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import "@blessing-ui/core/styles/reveal.css";
  import "@blessing-ui/core/styles/components/BlessNovelBox.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    name,
    avatar,
    emblem = false,
    text: lineText,
    speed = 30,
    instant = false,
    more,
    interactive = false,
    labels,
    class: className = "",
    portrait,
    nameSlot,
    children,
    ondone,
    onnext,
    ...rest
  }: BlessNovelBoxProps = $props();

  const expressionFrame = useExpressionFrame("text", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessNovelBox");
  const words = $derived<BlessNovelBoxLabels>({
    next: "Next line",
    skip: "Show full line",
    ...(pack() as Partial<BlessNovelBoxLabels>),
    ...labels,
  });

  let el = $state<HTMLElement | undefined>();
  let revealed = $state<number | null>(null);
  let timer = 0;

  const hasPortrait = $derived(Boolean(avatar || emblem || portrait));
  const showMore = $derived(more ?? (interactive || !instant));
  const letters = $derived([...(lineText ?? "")]);
  const shown = $derived(
    revealed === null ? (lineText ?? "") : letters.slice(0, revealed).join(""),
  );
  const done = $derived(revealed === null);

  function isCalm() {
    if (typeof window === "undefined") return true;
    if (reducedMotion()) return true;
    if (el?.closest('[data-motion="calm"]')) return true;
    return document.documentElement.dataset.motion === "calm";
  }

  function finish(notify = true) {
    if (timer) {
      clearInterval(timer);
      timer = 0;
    }
    const wasTyping = revealed !== null;
    revealed = null;
    if (wasTyping && notify) ondone?.();
  }

  function play() {
    if (timer) {
      clearInterval(timer);
      timer = 0;
    }
    if (lineText === undefined) {
      revealed = null;
      return;
    }
    const total = letters.length;
    if (instant || speed <= 0 || isCalm() || total === 0) {
      revealed = null;
      ondone?.();
      return;
    }
    revealed = 0;
    timer = window.setInterval(() => {
      const next = (revealed ?? 0) + 1;
      if (next >= total) finish();
      else revealed = next;
    }, speed);
  }

  function onMore() {
    if (!done) finish();
    else onnext?.();
  }

  $effect(() => {
    void speed;
    void instant;
    void lineText;
    if (typeof window === "undefined") return;
    play();
    return () => {
      if (timer) clearInterval(timer);
    };
  });
</script>

<figure
  bind:this={el}
  class={[
    "bless-novel",
    done ? "bless-novel--done" : "",
    hasPortrait ? "bless-novel--portrait" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if hasPortrait}
    <div class="bless-novel__portrait" aria-hidden="true">
      {#if portrait}
        {@render portrait()}
      {:else if avatar}
        <img src={avatar} alt="" class="bless-novel__avatar" />
      {:else if emblem}
        <svg class="bless-novel__emblem" viewBox="0 0 32 32" width="24" height="24">
          <g transform="rotate(-10 16 16)">
            <ellipse cx="16" cy="8" rx="4.2" ry="6.8" fill="#cc466a" />
            <ellipse cx="16" cy="8" rx="4.2" ry="6.8" fill="#e6a817" transform="rotate(72 16 16)" />
            <ellipse
              cx="16"
              cy="8"
              rx="4.2"
              ry="6.8"
              fill="#2f75ad"
              transform="rotate(144 16 16)"
            />
            <ellipse
              cx="16"
              cy="8"
              rx="4.2"
              ry="6.8"
              fill="#8f5c8a"
              transform="rotate(216 16 16)"
            />
            <ellipse
              cx="16"
              cy="8"
              rx="4.2"
              ry="6.8"
              fill="#687b00"
              transform="rotate(288 16 16)"
            />
          </g>
        </svg>
      {/if}
    </div>
  {/if}
  {#if name || nameSlot}
    <figcaption class="bless-novel__name">
      <span>
        {#if nameSlot}
          {@render nameSlot()}
        {:else}
          {name}
        {/if}
      </span>
    </figcaption>
  {/if}
  <p class="bless-novel__text">
    {#if lineText !== undefined}
      <span aria-hidden="true">{shown}</span>
      <span class="bless-sr">{lineText}</span>
    {:else}
      {@render children?.()}
    {/if}
  </p>
  {#if interactive && showMore}
    <button
      type="button"
      class="bless-hit bless-novel__more bless-novel__more--btn"
      aria-label={done ? words.next : words.skip}
      onclick={onMore}
    >
      <BlessIcon name="chevron-down" size="xs" />
    </button>
  {:else if showMore}
    <span class="bless-novel__more" aria-hidden="true">
      <BlessIcon name="chevron-down" size="xs" />
    </span>
  {/if}
</figure>
