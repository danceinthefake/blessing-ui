<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessPasswordInputLabels {
    show: string;
  }

  export interface BlessPasswordInputProps extends BlessExpressionOptions {
    /** show the strength meter under the field */
    meter?: boolean;
    value?: string;
    labels?: Partial<BlessPasswordInputLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessInput from "./BlessInput.svelte";
  import BlessPasswordMeter from "./BlessPasswordMeter.svelte";
  import "@blessing-ui/core/styles/components/BlessPasswordInput.css";

  let {
    expression,
    expressionMotion,
    meter = false,
    value = $bindable(""),
    labels,
    class: className = "",
    ...rest
  }: BlessPasswordInputProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPasswordInput");
  const text = $derived<BlessPasswordInputLabels>({
    show: "Show password",
    ...(pack() as Partial<BlessPasswordInputLabels>),
    ...labels,
  });

  let shown = $state(false);
</script>

<div class={["bless-password", className].filter(Boolean).join(" ")} {...expressionFrame()}>
  <BlessInput
    {...rest}
    autocomplete={meter ? "new-password" : "current-password"}
    bind:value
    type={shown ? "text" : "password"}
  >
    {#snippet suffix()}
      <button
        type="button"
        class="bless-password__toggle"
        aria-label={text.show}
        aria-pressed={shown}
        onclick={() => (shown = !shown)}
      >
        <span aria-hidden="true">{shown ? "◉" : "◎"}</span>
      </button>
    {/snippet}
  </BlessInput>
  {#if meter}
    <BlessPasswordMeter {value} class="bless-password__meter" />
  {/if}
</div>
