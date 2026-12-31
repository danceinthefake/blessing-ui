<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessReceiptStatus = "sending" | "sent" | "delivered" | "read" | "failed";

  export interface BlessReadReceiptLabels extends Partial<Record<BlessReceiptStatus, string>> {
    retry?: string;
    readBy?: (names: string) => string;
  }

  export interface BlessReadReceiptProps extends BlessExpressionOptions {
    status: BlessReceiptStatus;
    readBy?: string[];
    time?: string;
    labels?: BlessReadReceiptLabels;
    locale?: string;
    onretry?: () => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/sr.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessReadReceipt.css";

  const MARK: Record<BlessReceiptStatus, string> = {
    sending: "◷",
    sent: "✓",
    delivered: "✓✓",
    read: "✓✓",
    failed: "!",
  };

  let {
    expression,
    expressionMotion,
    status,
    readBy,
    time,
    labels,
    locale = "en",
    onretry,
    class: className = "",
    ...rest
  }: BlessReadReceiptProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessReadReceipt");
  const text = $derived({
    sending: "Sending",
    sent: "Sent",
    delivered: "Delivered",
    read: "Read",
    failed: "Not sent",
    retry: "Try again",
    readBy: (n: string) => `Read by ${n}`,
    ...(pack() as BlessReadReceiptLabels),
    ...labels,
  });

  const words = $derived(
    status === "read" && readBy?.length
      ? text.readBy!(new Intl.ListFormat(locale, { type: "conjunction" }).format(readBy))
      : text[status],
  );
</script>

<span
  class={["bless-receipt", `is-${status}`, className].filter(Boolean).join(" ")}
  title={words}
  {...rest}
  {...expressionFrame()}
>
  {#if time}<span class="bless-receipt__time">{time}</span>{/if}
  <span class="bless-receipt__mark" aria-hidden="true">{MARK[status]}</span>
  <span class="bless-receipt__words" class:bless-sr={status !== "read" && status !== "failed"}>
    {words}
  </span>
  {#if status === "failed"}
    <button type="button" class="bless-receipt__retry" onclick={() => onretry?.()}>
      {text.retry}
    </button>
  {/if}
</span>
