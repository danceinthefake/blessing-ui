<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessLabelProps {
    for?: string;
    /** draws the * only; put `required` on the control too */
    required?: boolean;
    /** a word or two after the label ("optional"); it is part of the label's accessible name */
    hint?: string;
    disabled?: boolean;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessLabel.css";

  let {
    for: htmlFor,
    required = false,
    hint,
    disabled = false,
    class: className = "",
    children,
    ...rest
  }: BlessLabelProps = $props();
</script>

<label
  class={["bless-label", disabled ? "bless-label--disabled" : "", className].filter(Boolean).join(" ")}
  for={htmlFor}
  {...rest}
>
  <span class="bless-label__text">{@render children?.()}</span>
  {#if required}
    <span class="bless-label__required" aria-hidden="true">*</span>
  {/if}
  {#if hint}
    <span class="bless-label__hint">{hint}</span>
  {/if}
</label>