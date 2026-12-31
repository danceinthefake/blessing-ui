<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessCopyButtonLabels {
    copyFailed?: string;
    copy: string;
    copied: string;
    copiedLive: string;
  }

  export interface BlessCopyButtonProps extends BlessExpressionOptions {
    /** the text to copy */
    value: string;
    variant?: "solid" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    /** ms the "Copied" state stays */
    timeout?: number;
    labels?: Partial<BlessCopyButtonLabels>;
    oncopy?: (value: string) => void;
    children?: Snippet<[{ copied: boolean }]>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useCopy } from "../internal/copy.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessCopyButton.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    value,
    variant = "outline",
    size = "md",
    timeout = 2000,
    labels,
    oncopy,
    children,
    class: className = "",
    ...rest
  }: BlessCopyButtonProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessCopyButton");
  const text = $derived<BlessCopyButtonLabels>({
    copyFailed: "Copy failed. Try again.",
    copy: "Copy",
    copied: "Copied",
    copiedLive: "Copied to clipboard",
    ...(pack() as Partial<BlessCopyButtonLabels>),
    ...labels,
  });

  const clipboard = useCopy(() => value);
  const copied = $derived(clipboard.copied);

  async function copy() {
    const payload = value;
    if (await clipboard.write(payload, timeout)) oncopy?.(payload);
  }
</script>

<span class={["bless-copy", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <BlessButton {variant} {size} onclick={copy}>
    {#if children}
      {@render children({ copied })}
    {:else}
      {copied ? text.copied : text.copy}
    {/if}
  </BlessButton>
  {#if clipboard.failed}
    <span role="alert">{text.copyFailed}</span>
  {/if}
  <span class="bless-copy__live bless-sr" role="status" aria-live="polite">
    {copied ? text.copiedLive : ""}
  </span>
</span>
