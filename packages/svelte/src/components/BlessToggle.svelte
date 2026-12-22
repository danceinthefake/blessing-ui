<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessToggleProps extends BlessExpressionOptions {
    /** required inside a BlessToggleGroup */
    value?: string | number;
    pressed?: boolean;
    size?: "sm" | "md" | "lg";
    color?: "text" | "accent" | "danger";
    disabled?: boolean;
    label?: string;
    class?: string;
    onchange?: (pressed: boolean) => void;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { getContext } from "svelte";
  import BlessSkew from "./BlessSkew.svelte";
  import { toggleGroupKey, type ToggleGroupContext } from "./toggle";
  import "@blessing-ui/core/styles/components/BlessToggle.css";

  let {
    expression,
    expressionMotion,
    value,
    pressed = $bindable(false),
    size = "md",
    color = "accent",
    disabled = false,
    label,
    class: className = "",
    onchange,
    children,
    ...rest
  }: BlessToggleProps = $props();

  let group: ToggleGroupContext | undefined;
  try {
    group = getContext<ToggleGroupContext | undefined>(toggleGroupKey);
  } catch {
    group = undefined;
  }

  const isDisabled = $derived(disabled || !!group?.disabled);
  const isOn = $derived(group && value !== undefined ? group.has(value) : pressed);

  function handleToggle() {
    if (isDisabled) return;
    if (group && value !== undefined) {
      group.toggle(value);
    } else {
      pressed = !pressed;
      onchange?.(pressed);
    }
  }
</script>

<BlessSkew
  as="button"
  type="button"
  class={[
    "bless-toggle",
    `bless-toggle--${size}`,
    `bless-toggle--${color}`,
    isOn ? "bless-toggle--on" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  color={isOn ? color : "none"}
  aria-pressed={isOn}
  aria-label={label}
  disabled={isDisabled}
  onclick={handleToggle}
  {...rest}
  {expression}
  {expressionMotion}
>
  {@render children?.()}
</BlessSkew>
