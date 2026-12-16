<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessFloatLabelProps {
    label: string;
    /** id of the control; by default the control inside takes the wrapper's id */
    for?: string;
    /** over = floats up on focus/value; in = always inside, top-aligned (IFTA) */
    variant?: "over" | "in";
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { untrack } from "svelte";
  import { useLabelFor } from "../runes/useFieldId.svelte";
  import "@blessing-ui/core/styles/components/BlessFloatLabel.css";

  let {
    label,
    for: forId,
    variant = "over",
    class: className = "",
    children,
    ...rest
  }: BlessFloatLabelProps = $props();

  const uid = $props.id();
  const providedId = useLabelFor(
    untrack(() => forId),
    uid,
  );
  const labelFor = $derived(forId ?? providedId);
</script>

<div
  class={["bless-float", `bless-float--${variant}`, className].filter(Boolean).join(" ")}
  {...rest}
>
  {@render children?.()}
  <label class="bless-float__label" for={labelFor}>{label}</label>
</div>
