<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessDockItem {
    id: string;
    label: string;
    /** a character, emoji or short text drawn big; use the `item` snippet for an image or icon */
    icon?: string;
    href?: string;
    badge?: string | number;
    disabled?: boolean;
  }

  /** Scale for an item whose centre is `distance` px from the pointer: `max` at 0, 1 beyond `radius`. */
  export function magnify(distance: number, radius: number, max: number): number {
    const d = Math.abs(distance);
    return d >= radius ? 1 : 1 + (max - 1) * (0.5 + 0.5 * Math.cos((Math.PI * d) / radius));
  }

  export interface BlessDockProps extends BlessExpressionOptions {
    items: BlessDockItem[];
    /** the screen edge it sits on: sets the direction it lays out, grows and is navigated in */
    position?: "bottom" | "left" | "right";
    /** px, the resting size of an icon */
    size?: number;
    /** how much the icon under the pointer grows; 1 turns the effect off */
    magnification?: number;
    /** px of reach either side of the pointer */
    radius?: number;
    label?: string;
    class?: string;
    onselect?: (item: BlessDockItem) => void;
    item?: Snippet<[{ item: BlessDockItem }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { reducedMotion } from "../runes/useMedia.svelte";
  import "@blessing-ui/core/styles/components/BlessDock.css";

  let {
    expression,
    expressionMotion,
    items,
    position = "bottom",
    size = 44,
    magnification = 1.6,
    radius = 110,
    label = "Dock",
    class: className = "",
    onselect,
    item,
    ...rest
  }: BlessDockProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const vertical = $derived(position !== "bottom");
  let root = $state<HTMLElement | undefined>(undefined);
  let scales = $state<number[]>([]);
  let active = $state(0);

  function scaleOf(i: number): number {
    return scales[i] ?? 1;
  }

  function live(): boolean {
    return magnification > 1 && !reducedMotion();
  }

  function centres(): number[] {
    return Array.from(root?.querySelectorAll<HTMLElement>(".bless-dock__item") ?? [], (el) => {
      const r = el.getBoundingClientRect();
      return vertical ? r.top + r.height / 2 : r.left + r.width / 2;
    });
  }

  function grow(at: number) {
    scales = centres().map((c) => magnify(c - at, radius, magnification));
  }

  function calm() {
    scales = [];
  }

  function onMove(e: PointerEvent) {
    if (e.pointerType === "touch" || !live()) return;
    grow(vertical ? e.clientY : e.clientX);
  }

  function onFocusin(e: FocusEvent) {
    const el = e.target as HTMLElement;
    const i = Array.from(root?.querySelectorAll(".bless-dock__item") ?? []).indexOf(el);
    if (i < 0) return;
    active = i;
    if (live() && el.matches(":focus-visible")) {
      const r = el.getBoundingClientRect();
      grow(vertical ? r.top + r.height / 2 : r.left + r.width / 2);
    }
  }

  function onKey(e: KeyboardEvent) {
    // a native disabled button can't take focus, so it is skipped
    const els = Array.from(
      root?.querySelectorAll<HTMLElement>(".bless-dock__item:not(:disabled)") ?? [],
    );
    const i = els.indexOf(document.activeElement as HTMLElement);
    if (i < 0 || !root) return;
    const [prev, next] = vertical ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"];
    const dir = getComputedStyle(root).direction === "rtl" && !vertical ? -1 : 1;
    let to: number | null = null;
    if (e.key === next) to = i + dir;
    else if (e.key === prev) to = i - dir;
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = els.length - 1;
    if (to === null) return;
    e.preventDefault();
    els[(to + els.length) % els.length]!.focus();
  }
</script>

{#snippet itemBody(it: BlessDockItem)}
  <span class="bless-dock__icon" aria-hidden="true">
    {#if item}
      {@render item({ item: it })}
    {:else}
      {it.icon}
    {/if}
  </span>
  <!-- the space keeps "Mail 3" apart for tools that read the text -->
  <span class="bless-dock__tip" aria-hidden="true">{it.label}</span>{" "}
  {#if it.badge != null}
    <span class="bless-dock__badge" aria-hidden="true">{it.badge}</span>
  {/if}
{/snippet}

<div
  bind:this={root}
  class={["bless-dock", `bless-dock--${position}`, className].filter(Boolean).join(" ")}
  role="toolbar"
  aria-label={label}
  aria-orientation={vertical ? "vertical" : "horizontal"}
  style:--_size={`${size}px`}
  onpointermove={onMove}
  onpointerleave={calm}
  onfocusin={onFocusin}
  onfocusout={calm}
  onkeydown={onKey}
  {...rest}
  {...expressionFrame()}
>
  {#each items as it, i (it.id)}
    {#if it.href}
      <a
        class="bless-dock__item"
        href={it.href}
        aria-disabled={it.disabled ? true : undefined}
        aria-label={it.badge != null ? `${it.label} ${it.badge}` : it.label}
        tabindex={active === i ? 0 : -1}
        style:--_s={scaleOf(i)}
        onclick={() => {
          if (!it.disabled) onselect?.(it);
        }}
      >
        {@render itemBody(it)}
      </a>
    {:else}
      <button
        type="button"
        class="bless-dock__item"
        disabled={it.disabled}
        aria-label={it.badge != null ? `${it.label} ${it.badge}` : it.label}
        tabindex={active === i ? 0 : -1}
        style:--_s={scaleOf(i)}
        onclick={() => {
          if (!it.disabled) onselect?.(it);
        }}
      >
        {@render itemBody(it)}
      </button>
    {/if}
  {/each}
</div>
