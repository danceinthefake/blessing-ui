<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessStageLabels {
    menu: string;
  }

  export interface BlessStageProps extends BlessExpressionOptions {
    /** mobile drawer state */
    open?: boolean;
    labels?: Partial<BlessStageLabels>;
    background?: Snippet;
    sidebar?: Snippet;
    children?: Snippet;
    footer?: Snippet;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useMedia } from "../runes/useMedia.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessStage.css";

  let {
    expression,
    expressionMotion,
    open = $bindable(false),
    labels,
    background,
    sidebar,
    children,
    footer,
    class: className = "",
    ...rest
  }: BlessStageProps = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessStage");
  const text = $derived<BlessStageLabels>({
    menu: "Menu",
    ...(pack() as Partial<BlessStageLabels>),
    ...labels,
  });

  const sp = useMedia();
  const sideId = $props.id();
  let toggle = $state<HTMLElement | undefined>();
  let side = $state<HTMLElement | undefined>();

  let prevSp = false;
  $effect(() => {
    const isSp = sp.value;
    if (prevSp && !isSp) open = false;
    prevSp = isSp;
  });

  // the drawer turns inert when it closes: take focus into it on open, back to the button after
  let prevOpen = false;
  let held = false;
  $effect.pre(() => {
    if (!open) held = !!side?.contains(document.activeElement);
  });
  $effect(() => {
    const isOpen = open;
    const was = prevOpen;
    prevOpen = isOpen;
    if (!sp.value || isOpen === was) return;
    tick().then(() => {
      if (isOpen) {
        side?.querySelector<HTMLElement>("a, button, [tabindex]")?.focus();
        // a disabled control refuses the focus, and Esc needs the focus inside
        if (!side?.contains(document.activeElement)) side?.focus();
      } else if (held || document.activeElement === document.body) toggle?.focus();
    });
  });

  function onKey(e: KeyboardEvent) {
    if (e.key === "Escape") open = false;
  }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  class={["bless-stage", open ? "bless-stage--open" : "", className].filter(Boolean).join(" ")}
  onkeydown={onKey}
  {...rest}
  {...expressionFrame()}
>
  {#if background}
    <div class="bless-stage__bg" aria-hidden="true">
      {@render background()}
    </div>
  {/if}

  {#if sp.value}
    <button
      bind:this={toggle}
      type="button"
      class="bless-stage__toggle"
      aria-expanded={open}
      aria-controls={sideId}
      onclick={() => (open = !open)}
    >
      <span class="bless-stage__toggle-bar" aria-hidden="true"></span>
      <span class="bless-sr">{text.menu}</span>
    </button>
  {/if}
  {#if sp.value && open}
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
    <div class="bless-stage__scrim" onclick={() => (open = false)}></div>
  {/if}

  <aside
    id={sideId}
    bind:this={side}
    class="bless-stage__side"
    tabindex="-1"
    aria-hidden={sp.value && !open ? "true" : undefined}
    inert={sp.value && !open ? true : undefined}
  >
    <div class="bless-stage__side-inner">{@render sidebar?.()}</div>
  </aside>

  <div class="bless-stage__main" inert={(sp.value && open) || undefined}>
    <main class="bless-stage__content">{@render children?.()}</main>
    {#if footer}
      <footer class="bless-stage__footer">{@render footer()}</footer>
    {/if}
  </div>
</div>
