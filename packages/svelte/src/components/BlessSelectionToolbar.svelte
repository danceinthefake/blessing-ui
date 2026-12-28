<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessSelectionAction {
    id: string;
    label: string;
    /** an emoji or a short sign; with an icon, the label is the name for screen readers */
    icon?: string;
  }

  export interface BlessSelection {
    text: string;
    /** a copy of the selected range, for example to wrap it in a mark */
    range: Range;
  }

  export interface BlessSelectionToolbarLabels {
    label: string;
  }

  export interface BlessSelectionToolbarProps extends BlessExpressionOptions {
    actions?: BlessSelectionAction[];
    /** the fewest letters a selection needs before the toolbar shows */
    minLength?: number;
    labels?: Partial<BlessSelectionToolbarLabels>;
    class?: string;
    onaction?: (id: string, selection: BlessSelection) => void;
    toolbar?: Snippet<[{ selection: BlessSelection | undefined; run: (id: string) => void }]>;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useRovingFocus } from "../runes/useRovingFocus.svelte";
  import "@blessing-ui/core/styles/components/BlessSelectionToolbar.css";

  let {
    expression,
    expressionMotion,
    actions = [],
    minLength = 1,
    labels,
    class: className = "",
    onaction,
    toolbar,
    children,
    ...rest
  }: BlessSelectionToolbarProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSelectionToolbar");
  const text = $derived<BlessSelectionToolbarLabels>({
    label: "Text actions",
    ...(pack() as Partial<BlessSelectionToolbarLabels>),
    ...labels,
  });

  let area = $state<HTMLElement | undefined>();
  let bar = $state<HTMLElement | undefined>();
  useRovingFocus(() => bar);

  let current = $state<BlessSelection | undefined>();
  let at = $state({ x: 0, y: 0, below: false });

  function place() {
    const r = current?.range.getBoundingClientRect();
    if (!r) return;
    const below = r.top < 56;
    at = { x: r.left + r.width / 2, y: below ? r.bottom + 8 : r.top - 8, below };
  }

  function read() {
    const sel = typeof getSelection === "function" ? getSelection() : null;
    if (bar?.contains(document.activeElement)) return;
    if (!sel || sel.isCollapsed || !sel.rangeCount || !area) {
      current = undefined;
      return;
    }
    const range = sel.getRangeAt(0);
    const t = sel.toString();
    if (!area.contains(range.commonAncestorContainer) || t.trim().length < minLength) {
      current = undefined;
      return;
    }
    current = { text: t, range: range.cloneRange() };
    place();
  }

  function hide(e: KeyboardEvent) {
    if (e.key !== "Escape" || !current) return;
    current = undefined;
    area?.focus?.();
  }

  function run(id: string) {
    if (!current) return;
    onaction?.(id, current);
    current = undefined;
    getSelection()?.removeAllRanges();
  }

  $effect(() => {
    if (typeof document === "undefined") return;
    document.addEventListener("selectionchange", read);
    addEventListener("scroll", place, true);
    addEventListener("resize", place);
    return () => {
      document.removeEventListener("selectionchange", read);
      removeEventListener("scroll", place, true);
      removeEventListener("resize", place);
    };
  });
</script>

<div
  bind:this={area}
  class={["bless-seltool", className].filter(Boolean).join(" ")}
  onkeydown={hide}
  {...rest}
  {...expressionFrame()}
>
  {@render children?.()}
  {#if current}
    <!-- svelte-ignore a11y_interactive_supports_focus (focus moves to the buttons inside the toolbar, not to the toolbar) -->
    <div
      bind:this={bar}
      class={["bless-seltool__bar", at.below ? "bless-seltool__bar--below" : ""]
        .filter(Boolean)
        .join(" ")}
      role="toolbar"
      aria-label={text.label}
      style:left="{at.x}px"
      style:top="{at.y}px"
      onmousedown={(e) => e.preventDefault()}
    >
      {#if toolbar}
        {@render toolbar({ selection: current, run })}
      {:else}
        {#each actions as a (a.id)}
          <button
            type="button"
            class="bless-seltool__btn"
            aria-label={a.icon ? a.label : undefined}
            title={a.icon ? a.label : undefined}
            onclick={() => run(a.id)}
          >
            {#if a.icon}
              <span aria-hidden="true">{a.icon}</span>
            {:else}
              {a.label}
            {/if}
          </button>
        {/each}
      {/if}
    </div>
  {/if}
</div>
