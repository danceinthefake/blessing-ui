<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  import type { BlessMenuItem } from "./menu";

  export interface BlessSplitButtonLabels {
    menu: string;
  }

  export interface BlessSplitButtonProps extends BlessExpressionOptions {
    label: string;
    items: BlessMenuItem[];
    color?: "text" | "accent" | "danger";
    variant?: "solid" | "outline";
    size?: "sm" | "md" | "lg";
    disabled?: boolean;
    loading?: boolean;
    labels?: Partial<BlessSplitButtonLabels>;
    class?: string;
    onclick?: (e: MouseEvent) => void;
    onselect?: (item: BlessMenuItem) => void;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessButtonGroup from "./BlessButtonGroup.svelte";
  import BlessDropdownMenu from "./BlessDropdownMenu.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import "@blessing-ui/core/styles/components/BlessSplitButton.css";

  let {
    expression,
    expressionMotion,
    label,
    items,
    color = "text",
    variant = "solid",
    size = "md",
    disabled = false,
    loading = false,
    labels,
    class: className = "",
    onclick,
    onselect,
    children,
    ...rest
  }: BlessSplitButtonProps = $props();

  const pack = useLabelPack("BlessSplitButton");
  const text = $derived<BlessSplitButtonLabels>({
    menu: "More actions",
    ...(pack() as Partial<BlessSplitButtonLabels>),
    ...labels,
  });
</script>

<BlessButtonGroup
  class={["bless-splitbtn", className].filter(Boolean).join(" ")}
  {label}
  {...rest}
  {expression}
  {expressionMotion}
>
  <BlessButton {color} {variant} {size} {disabled} {loading} {onclick}>
    {#if children}
      {@render children()}
    {:else}
      {label}
    {/if}
  </BlessButton>
  <BlessDropdownMenu {items} placement="bottom-end" {onselect}>
    {#snippet trigger({ open })}
      <BlessButton
        {color}
        {variant}
        {size}
        {disabled}
        aria-label={text.menu}
        aria-expanded={open}
        class="bless-splitbtn__more"
      >
        <BlessIcon name="chevron-down" size="xs" />
      </BlessButton>
    {/snippet}
  </BlessDropdownMenu>
</BlessButtonGroup>
