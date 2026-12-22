<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessCoupon {
    code: string;
    saving?: string;
  }

  export interface BlessCouponInputLabels {
    label: string;
    apply: string;
    remove: (code: string) => string;
    applied: (code: string) => string;
  }

  export interface BlessCouponInputProps extends BlessExpressionOptions {
    applied?: BlessCoupon;
    error?: string;
    loading?: boolean;
    uppercase?: boolean;
    labels?: Partial<BlessCouponInputLabels>;
    class?: string;
    onapply?: (code: string) => void;
    onremove?: (code: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { untrack } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessInput from "./BlessInput.svelte";
  import "@blessing-ui/core/styles/components/BlessCouponInput.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    applied,
    error,
    loading = false,
    uppercase = true,
    labels,
    class: className = "",
    onapply,
    onremove,
    ...rest
  }: BlessCouponInputProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessCouponInput");
  const text = $derived<BlessCouponInputLabels>({
    label: "Discount code",
    apply: "Apply",
    remove: (c: string) => `Remove the code ${c}`,
    applied: (c: string) => `Code ${c} applied`,
    ...(pack() as Partial<BlessCouponInputLabels>),
    ...labels,
  });

  let code = $state("");
  let status = $state("");

  // like the 0.14 watch: speak and clear only when the applied code changes, not at mount
  let shownCode = untrack(() => applied?.code);
  $effect(() => {
    const c = applied?.code;
    if (c === shownCode) return;
    shownCode = c;
    status = c ? untrack(() => text.applied(c)) : "";
    if (c) code = "";
  });

  function submit(e: Event) {
    e.preventDefault();
    const c = code.trim();
    if (c && !loading) onapply?.(uppercase ? c.toUpperCase() : c);
  }
</script>

<div class={["bless-coupon", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  {#if applied}
    <div class="bless-coupon__chip">
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <path d="M2 8.6V2.5h6.1L14 8.4 8.4 14z" />
        <circle cx="5" cy="5.5" r="1" />
      </svg>
      <span class="bless-coupon__code">{applied.code}</span>
      {#if applied.saving}
        <span class="bless-coupon__saving">{applied.saving}</span>
      {/if}
      <button
        type="button"
        class="bless-coupon__remove"
        aria-label={text.remove(applied.code)}
        title={text.remove(applied.code)}
        onclick={() => onremove?.(applied.code)}
      >
        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
          <path d="M4 4l8 8M12 4l-8 8" />
        </svg>
      </button>
    </div>
  {:else}
    <form class="bless-coupon__form" onsubmit={submit}>
      <BlessInput
        bind:value={code}
        class={["bless-coupon__field", uppercase ? "is-upper" : ""].filter(Boolean).join(" ")}
        aria-label={text.label}
        placeholder={text.label}
        {error}
        autocomplete="off"
        spellcheck={false}
      />
      <BlessButton type="submit" variant="outline" {loading} disabled={!code.trim()}>
        {text.apply}
      </BlessButton>
    </form>
  {/if}
  <span class="bless-sr" role="status">{status}</span>
</div>
