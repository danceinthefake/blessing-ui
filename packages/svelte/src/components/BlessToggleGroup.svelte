<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessToggleGroupProps<
    T extends string | number = string,
  > extends BlessExpressionOptions {
    type?: "single" | "multiple";
    value?: T | T[];
    disabled?: boolean;
    label?: string;
    class?: string;
    onchange?: (value: T | T[] | undefined) => void;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts" generics="T extends string | number = string">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { setContext } from "svelte";
  import { toggleGroupKey, type ToggleGroupContext } from "./toggle";
  import "@blessing-ui/core/styles/components/BlessToggleGroup.css";

  let {
    expression,
    expressionMotion,
    type = "single",
    value = $bindable<T | T[] | undefined>(undefined),
    disabled = false,
    label,
    class: className = "",
    onchange,
    children,
    ...rest
  }: BlessToggleGroupProps<T> = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const ctx: ToggleGroupContext = {
    has(v: string | number) {
      return Array.isArray(value) ? value.includes(v as T) : value === v;
    },
    toggle(v: string | number) {
      const val = v as T;
      if (type === "multiple") {
        const arr = Array.isArray(value) ? value : [];
        value = arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];
      } else {
        value = value === val ? undefined : val;
      }
      onchange?.(value);
    },
    get disabled() {
      return disabled;
    },
  };

  setContext(toggleGroupKey, ctx);
</script>

<div
  class={["bless-toggle-group", "bless-lean", className].filter(Boolean).join(" ")}
  role="group"
  aria-label={label}
  {...rest}
  {...expressionFrame()}
>
  {@render children?.()}
</div>
