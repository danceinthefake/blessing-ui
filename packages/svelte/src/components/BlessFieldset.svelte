<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessFieldsetProps {
    legend?: string | Snippet;
    toggleable?: boolean;
    disabled?: boolean;
    collapsed?: boolean;
    class?: string;
    onchange?: (collapsed: boolean) => void;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessFieldset.css";

  let {
    legend,
    toggleable = false,
    disabled = false,
    collapsed = $bindable(false),
    class: className = "",
    onchange,
    children,
    ...rest
  }: BlessFieldsetProps = $props();

  const id = $props.id();

  function toggle() {
    collapsed = !collapsed;
    onchange?.(collapsed);
  }
</script>

<fieldset
  class={["bless-fieldset", collapsed ? "bless-fieldset--collapsed" : "", className]
    .filter(Boolean)
    .join(" ")}
  {disabled}
  {...rest}
>
  <legend class="bless-fieldset__legend">
    {#if toggleable}
      <button
        type="button"
        class="bless-fieldset__toggle"
        aria-expanded={!collapsed}
        aria-controls={id}
        onclick={toggle}
      >
        <span class="bless-fieldset__chevron" aria-hidden="true">›</span>
        {#if typeof legend === "function"}
          {@render legend()}
        {:else if legend}
          {legend}
        {/if}
      </button>
    {:else}
      <span>
        {#if typeof legend === "function"}
          {@render legend()}
        {:else if legend}
          {legend}
        {/if}
      </span>
    {/if}
  </legend>
  <div {id} class="bless-fieldset__content" style:display={collapsed ? "none" : undefined}>
    {@render children?.()}
  </div>
</fieldset>
