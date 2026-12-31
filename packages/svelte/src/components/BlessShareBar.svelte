<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessShareTarget {
    label: string;
    /** the share link of the service, with the page in it */
    href: string;
  }

  export interface BlessShareBarLabels {
    copyFailed?: string;
    title: string;
    share: string;
    copy: string;
    copied: string;
  }

  export interface BlessShareBarProps extends BlessExpressionOptions {
    /** the page to share */
    url: string;
    title?: string;
    /** share links of the services you choose */
    targets?: BlessShareTarget[];
    labels?: Partial<BlessShareBarLabels>;
    class?: string;
    onshared?: (how: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useCopy } from "../internal/copy.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessShareBar.css";

  let {
    expression,
    expressionMotion,
    url,
    title,
    targets = [],
    labels,
    class: className = "",
    onshared,
    ...rest
  }: BlessShareBarProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessShareBar");
  const text = $derived<BlessShareBarLabels>({
    copyFailed: "Copy failed. Try again.",
    title: "Share",
    share: "Share…",
    copy: "Copy link",
    copied: "Link copied",
    ...(pack() as Partial<BlessShareBarLabels>),
    ...labels,
  });

  let canShare = $state(false);
  const clipboard = useCopy(() => url);
  const said = $derived(clipboard.copied ? text.copied : "");

  $effect(() => {
    canShare = typeof navigator !== "undefined" && "share" in navigator;
  });

  async function share() {
    try {
      await navigator.share({ url, title });
      onshared?.("system");
    } catch {
      /* reader closed the share sheet */
    }
  }

  async function copy() {
    if (await clipboard.write(url)) onshared?.("copy");
  }
</script>

<div
  class={["bless-share", className].filter(Boolean).join(" ")}
  role="group"
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  {#if canShare}
    <button type="button" class="bless-share__btn is-main" onclick={share}>
      <span aria-hidden="true">⇪</span>
      {text.share}
    </button>
  {/if}
  <button type="button" class="bless-share__btn" onclick={copy}>
    {said || text.copy}
  </button>
  {#each targets as t (t.label)}
    <a
      class="bless-share__btn"
      href={t.href}
      target="_blank"
      rel="noopener"
      onclick={() => onshared?.(t.label)}
    >
      {t.label}
    </a>
  {/each}
  {#if clipboard.failed}
    <span role="alert">{text.copyFailed}</span>
  {/if}
  <span class="bless-sr" role="status">{said}</span>
</div>
