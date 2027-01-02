<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessLayoutProps extends BlessExpressionOptions {
    breakpoint?: number;
    reveal?: boolean;
    leftWidth?: string;
    rightWidth?: string;
    swipe?: boolean;
    edge?: number;
    left?: boolean;
    right?: boolean;
    header?: Snippet;
    footer?: Snippet;
    leftSlot?: Snippet;
    rightSlot?: Snippet;
    children?: Snippet;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { usePan } from "../runes/useGesture.svelte";
  import "@blessing-ui/core/styles/components/BlessLayout.css";

  let {
    expression,
    expressionMotion,
    breakpoint = 1024,
    reveal = true,
    leftWidth = "280px",
    rightWidth = "280px",
    swipe = true,
    edge = 24,
    left = $bindable(false),
    right = $bindable(false),
    header,
    footer,
    leftSlot,
    rightSlot,
    children,
    class: className = "",
    ...rest
  }: BlessLayoutProps = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));

  let root = $state<HTMLElement | undefined>();
  let narrow = $state(false);
  let hidden = $state(false);
  let lastY = 0;
  let opener: HTMLElement | null = null;
  let fromEdge: "left" | "right" | null = null;

  $effect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const q = `(max-width: ${breakpoint - 1}px)`;
    const mql = window.matchMedia(q);
    const update = () => {
      narrow = mql.matches;
    };
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  });

  $effect(() => {
    if (!narrow) {
      left = false;
      right = false;
    }
  });

  // an open flag covers nothing when the app gives no slot for that side
  const shown = $derived(
    !narrow ? null : left && leftSlot ? "left" : right && rightSlot ? "right" : null,
  );
  const covered = $derived(shown !== null);

  // before the DOM update: the part that holds the opener turns inert
  $effect.pre(() => {
    if (covered) opener ??= document.activeElement as HTMLElement | null;
  });

  $effect(() => {
    const side = shown;
    tick().then(() => {
      if (side) {
        const drawer = root?.querySelector<HTMLElement>(`.bless-layout__drawer--${side}`);
        const first = drawer?.querySelector<HTMLElement>(
          ':is(a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"]))',
        );
        first?.focus();
        // a disabled control refuses the focus, and Esc needs the focus inside
        if (!drawer?.contains(document.activeElement)) drawer?.focus();
      } else {
        // a wider window also closes the drawer, and focus must stay where it is
        if (narrow) opener?.focus?.();
        opener = null;
      }
    });
  });

  function onScroll() {
    if (!reveal) return;
    const y = window.scrollY;
    hidden = y > 64 && y > lastY;
    lastY = y;
  }

  $effect(() => {
    if (typeof window === "undefined") return;
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  });

  usePan(
    () => root,
    (e) => {
      if (!swipe || !narrow) return;
      if (e.phase === "start") {
        const x = e.event.clientX;
        fromEdge =
          leftSlot && x <= edge ? "left" : rightSlot && x >= innerWidth - edge ? "right" : null;
      } else if (e.phase === "end") {
        if (fromEdge === "left" && e.dx > 60) left = true;
        else if (fromEdge === "right" && e.dx < -60) right = true;
        else if (left && e.dx < -60) left = false;
        else if (right && e.dx > 60) right = false;
        fromEdge = null;
      }
    },
    { pointerTypes: ["touch", "pen"] },
  );

  function onKey(e: KeyboardEvent) {
    if (e.key === "Escape" && narrow) {
      left = false;
      right = false;
    }
  }

  function closeDrawers() {
    left = false;
    right = false;
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<div
  bind:this={root}
  class={[
    "bless-layout",
    narrow ? "bless-layout--narrow" : "",
    hidden ? "bless-layout--hidden" : "",
    left ? "bless-layout--left" : "",
    right ? "bless-layout--right" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  style={`--_lw: ${leftWidth}; --_rw: ${rightWidth}`}
  onkeydown={onKey}
  {...rest}
  {...expressionFrame()}
>
  {#if header}
    <header class="bless-layout__header" inert={covered || undefined}>{@render header()}</header>
  {/if}
  <div class="bless-layout__body">
    {#if leftSlot}
      <aside
        class="bless-layout__drawer bless-layout__drawer--left"
        tabindex="-1"
        inert={narrow && !left ? true : undefined}
        aria-hidden={narrow && !left ? "true" : undefined}
      >
        {@render leftSlot()}
      </aside>
    {/if}
    <main class="bless-layout__page" inert={covered || undefined}>{@render children?.()}</main>
    {#if rightSlot}
      <aside
        class="bless-layout__drawer bless-layout__drawer--right"
        tabindex="-1"
        inert={narrow && !right ? true : undefined}
        aria-hidden={narrow && !right ? "true" : undefined}
      >
        {@render rightSlot()}
      </aside>
    {/if}
    {#if covered}
      <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
      <div class="bless-layout__backdrop" onclick={closeDrawers}></div>
    {/if}
  </div>
  {#if footer}
    <footer class="bless-layout__footer" inert={covered || undefined}>{@render footer()}</footer>
  {/if}
</div>
