<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessTab {
    value: string;
    label: string;
    disabled?: boolean;
  }

  export interface BlessTabsProps extends BlessExpressionOptions {
    tabs: BlessTab[];
    value?: string;
    activation?: "automatic" | "manual";
    color?: "text" | "accent" | "danger";
    label?: string;
    class?: string;
    tab?: Snippet<[{ tab: BlessTab; active: boolean }]>;
    children?: Snippet<[{ tab: BlessTab; active: boolean }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/navigation-expressions.css";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import BlessSkew from "./BlessSkew.svelte";
  import "@blessing-ui/core/styles/components/BlessTabs.css";

  let {
    expression,
    expressionMotion,
    tabs,
    value = $bindable(""),
    activation = "automatic",
    color = "accent",
    label,
    class: className = "",
    tab,
    children,
    ...rest
  }: BlessTabsProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const uid = $props.id();
  const enabled = $derived(tabs.filter((t) => !t.disabled));
  const current = $derived(tabs.some((t) => t.value === value) ? value : (enabled[0]?.value ?? ""));
  let focused = $state<string | undefined>();
  let listEl = $state<HTMLElement | undefined>();

  const ix = (t: BlessTab) => tabs.indexOf(t);

  function focusTab(v: string) {
    focused = v;
    const i = tabs.findIndex((t) => t.value === v);
    const btns = listEl?.querySelectorAll<HTMLButtonElement>(".bless-tabs__tab");
    btns?.[i]?.focus();
    if (activation === "automatic") value = v;
  }

  function onKey(e: KeyboardEvent) {
    const list = enabled;
    const i = list.findIndex((t) => t.value === (focused ?? current));
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[logicalKey(e)];
    let next: BlessTab | undefined;
    if (step) next = list[(i + step + list.length) % list.length];
    else if (e.key === "Home") next = list[0];
    else if (e.key === "End") next = list[list.length - 1];
    if (!next) return;
    e.preventDefault();
    focusTab(next.value);
  }
</script>

<div class={["bless-tabs", className].filter(Boolean).join(" ")} {...rest} {...appearance}>
  <!-- svelte-ignore a11y_interactive_supports_focus (focus moves between the tabs, not to the tab list) -->
  <div
    class="bless-tabs__list"
    role="tablist"
    aria-label={label}
    bind:this={listEl}
    onkeydown={onKey}
  >
    {#each tabs as t (t.value)}
      <BlessSkew
        as="button"
        type="button"
        role="tab"
        class={[
          "bless-tabs__tab",
          t.value === current ? "bless-tabs__tab--active" : "",
          `bless-tabs__tab--${color}`,
        ]
          .filter(Boolean)
          .join(" ")}
        color={t.value === current ? color : "none"}
        id={`${uid}-tab-${ix(t)}`}
        aria-selected={t.value === current}
        aria-controls={`${uid}-panel-${ix(t)}`}
        tabindex={t.value === (focused ?? current) ? 0 : -1}
        disabled={t.disabled}
        onclick={() => {
          value = t.value;
          focused = t.value;
        }}
        onfocus={() => {
          focused = t.value;
        }}
        onblur={() => {
          focused = undefined;
        }}
      >
        {#if tab}
          {@render tab({ tab: t, active: t.value === current })}
        {:else}
          {t.label}
        {/if}
      </BlessSkew>
    {/each}
  </div>
  {#each tabs as t (t.value)}
    <div
      role="tabpanel"
      hidden={t.value !== current}
      class="bless-tabs__panel"
      id={`${uid}-panel-${ix(t)}`}
      aria-labelledby={`${uid}-tab-${ix(t)}`}
      tabindex="0"
    >
      {@render children?.({ tab: t, active: t.value === current })}
    </div>
  {/each}
</div>
