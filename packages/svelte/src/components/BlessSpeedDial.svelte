<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessSpeedDialAction {
    label: string;
    value: string;
    icon?: string;
    color?: "text" | "accent" | "danger";
  }

  export interface BlessSpeedDialProps extends BlessExpressionOptions {
    actions: BlessSpeedDialAction[];
    direction?: "up" | "down" | "left" | "right";
    label?: string;
    color?: "text" | "accent";
    /** render in place instead of fixed at the bottom end corner */
    inline?: boolean;
    open?: boolean;
    onselect?: (action: BlessSpeedDialAction) => void;
    icon?: Snippet;
    action?: Snippet<[{ action: BlessSpeedDialAction }]>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessSpeedDial.css";

  let {
    expression,
    expressionMotion,
    actions,
    direction = "up",
    label = "Actions",
    color = "text",
    inline = false,
    open = $bindable(false),
    onselect,
    icon,
    action,
    class: className = "",
    ...rest
  }: BlessSpeedDialProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const id = $props.id();
  let root = $state<HTMLElement | undefined>();

  const fab = () => root?.querySelector<HTMLElement>(".bless-speed-dial__fab");

  // picking closes the list, which goes inert under the focused action: hand focus back, as Esc does
  function pick(a: BlessSpeedDialAction) {
    onselect?.(a);
    open = false;
    fab()?.focus();
  }

  // Esc from an action: the list turns inert while focus is in it, so hand focus back to the button
  function escape(e?: KeyboardEvent) {
    if (!open) return;
    e?.preventDefault(); // an enclosing dialog stays open
    open = false;
    fab()?.focus();
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "Escape") escape(e);
  }

  function onBlur(e: FocusEvent) {
    if (!root?.contains(e.relatedTarget as Node | null)) open = false;
  }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  bind:this={root}
  class={[
    "bless-speed-dial",
    `bless-speed-dial--${direction}`,
    open ? "bless-speed-dial--open" : "",
    inline ? "bless-speed-dial--inline" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  onkeydown={onKeyDown}
  onfocusout={onBlur}
  {...rest}
  {...expressionFrame()}
>
  <button
    type="button"
    class={`bless-speed-dial__fab bless-speed-dial__fab--${color}`}
    aria-label={label}
    aria-expanded={open}
    aria-controls={id}
    onclick={() => (open = !open)}
  >
    <span class="bless-speed-dial__plus" aria-hidden="true">
      {#if icon}
        {@render icon()}
      {:else}
        +
      {/if}
    </span>
  </button>
  <div
    {id}
    class="bless-speed-dial__list"
    role="group"
    aria-label={label}
    inert={!open || undefined}
  >
    {#each actions as a, i (a.value)}
      <button
        type="button"
        class={`bless-speed-dial__action bless-speed-dial__action--${a.color ?? "text"}`}
        style={`--_i:${i + 1}`}
        aria-label={a.label}
        title={a.label}
        onclick={() => pick(a)}
      >
        <span aria-hidden="true">
          {#if action}
            {@render action({ action: a })}
          {:else}
            {a.icon ?? a.label[0]}
          {/if}
        </span>
        <span class="bless-speed-dial__tip">{a.label}</span>
      </button>
    {/each}
  </div>
</div>
