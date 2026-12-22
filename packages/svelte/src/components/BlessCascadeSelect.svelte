<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessCascadeOption } from "@blessing-ui/core/helpers/cascade";

  export type { BlessCascadeOption };

  export interface BlessCascadeSelectProps<
    T extends string | number = string | number,
  > extends BlessExpressionOptions {
    options: BlessCascadeOption<T>[];
    value?: T | undefined;
    placeholder?: string;
    /** show the full path in the trigger (A › B › C) or only the leaf */
    showPath?: boolean;
    separator?: string;
    disabled?: boolean;
    invalid?: boolean;
    /** accessible name when there is no visible label */
    label?: string;
    id?: string;
    size?: "sm" | "md" | "lg";
    class?: string;
    onselect?: (option: BlessCascadeOption<T>, path: BlessCascadeOption<T>[]) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts" generics="T extends string | number = string | number">
  import { tick } from "svelte";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import { useFieldId, useFieldState } from "../runes/useFieldId.svelte";
  import BlessPopover from "./BlessPopover.svelte";
  import "@blessing-ui/core/styles/components/BlessCascadeSelect.css";

  let {
    expression,
    expressionMotion,
    options,
    value = $bindable<T | undefined>(),
    placeholder = "Select…",
    showPath = true,
    separator = " › ",
    disabled = false,
    invalid = false,
    label,
    id: idProp,
    size = "md",
    class: className = "bless-cascade",
    onselect,
    ...rest
  }: BlessCascadeSelectProps<T> = $props();

  const uid = $props.id();
  const getId = useFieldId(() => idProp, uid);
  const fieldId = $derived(getId());
  const fs = useFieldState();

  let open = $state(false);
  let trail = $state<number[]>([]);
  let active = $state<number[]>([0]);
  let panelEl = $state<HTMLElement | undefined>();

  const columns = $derived.by(() => {
    const cols: BlessCascadeOption<T>[][] = [options];
    let level = options;
    for (const i of trail) {
      const next = level[i]?.children;
      if (!next?.length) break;
      cols.push(next);
      level = next;
    }
    return cols;
  });

  const activeId = $derived.by(() => {
    const col = active.length - 1;
    return col >= 0 ? `${uid}-${col}-${active[col]}` : undefined;
  });

  function findPath(
    list: BlessCascadeOption<T>[],
    v: T,
    acc: BlessCascadeOption<T>[] = [],
  ): BlessCascadeOption<T>[] | null {
    for (const o of list) {
      if (o.value === v) return [...acc, o];
      if (o.children) {
        const r = findPath(o.children, v, [...acc, o]);
        if (r) return r;
      }
    }
    return null;
  }

  const selectedPath = $derived(value == null ? null : findPath(options, value));
  const displayText = $derived(
    !selectedPath
      ? ""
      : showPath
        ? selectedPath.map((o) => o.label).join(separator)
        : selectedPath.at(-1)!.label,
  );

  function enter(col: number, i: number) {
    const o = columns[col]?.[i];
    if (!o || o.disabled) return;
    trail = [...trail.slice(0, col), i];
    active = [...active.slice(0, col), i, 0];
  }

  function pick(col: number, i: number) {
    const o = columns[col]?.[i];
    if (!o || o.disabled) return;
    if (o.children?.length) return enter(col, i);
    value = o.value;
    onselect?.(o, [...trail.slice(0, col).map((t, k) => columns[k][t]!), o]);
    open = false;
  }

  function onKey(e: KeyboardEvent) {
    const col = Math.min(active.length - 1, columns.length - 1);
    const list = columns[col]!;
    const cur = active[col] ?? 0;
    const setActive = (i: number) => {
      active = [...active.slice(0, col), Math.max(0, Math.min(list.length - 1, i))];
    };
    switch (logicalKey(e)) {
      case "ArrowDown":
        e.preventDefault();
        setActive(cur + 1);
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive(cur - 1);
        break;
      case "ArrowRight":
        e.preventDefault();
        if (list[cur]?.children?.length) enter(col, cur);
        break;
      case "ArrowLeft":
        e.preventDefault();
        if (col > 0) {
          trail = trail.slice(0, col - 1);
          active = active.slice(0, col);
        }
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        pick(col, cur);
        break;
      case "Escape":
        if (open) e.preventDefault();
        open = false;
        break;
    }
  }

  $effect(() => {
    if (!open) return;
    tick().then(() => requestAnimationFrame(() => panelEl?.focus()));
    const p = selectedPath;
    if (!p) {
      trail = [];
      active = [0];
      return;
    }
    const idx: number[] = [];
    let level = options;
    for (const node of p) {
      idx.push(level.indexOf(node));
      level = node.children ?? [];
    }
    trail = idx.slice(0, -1);
    active = idx;
  });
</script>

<BlessPopover
  bind:open
  placement="bottom-start"
  class={className}
  {...rest}
  {expression}
  {expressionMotion}
>
  {#snippet anchor()}
    <button
      type="button"
      class={[
        "bless-cascade__trigger",
        `bless-cascade__trigger--${size}`,
        invalid || fs.invalid ? "bless-cascade__trigger--invalid" : "",
        !displayText ? "bless-cascade__trigger--empty" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      id={fieldId}
      {disabled}
      aria-label={label ? `${label}: ${displayText || placeholder}` : undefined}
      aria-describedby={fs.describedby}
      aria-haspopup="listbox"
      aria-expanded={open}
    >
      <span class="bless-cascade__text">{displayText || placeholder}</span>
      <span class="bless-cascade__chevron" aria-hidden="true"></span>
    </button>
  {/snippet}
  <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions (the panel holds focus and moves the active option with aria-activedescendant) -->
  <div
    bind:this={panelEl}
    class="bless-cascade__panel"
    tabindex="0"
    role="group"
    aria-activedescendant={activeId}
    onkeydown={onKey}
  >
    {#each columns as list, col (col)}
      <div class="bless-cascade__col" role="listbox" aria-label={`Level ${col + 1}`}>
        {#each list as o, i (String(o.value))}
          <!-- svelte-ignore a11y_interactive_supports_focus, a11y_click_events_have_key_events (the panel owns focus through aria-activedescendant and handles the keys; the click is for the pointer) -->
          <div
            id={`${uid}-${col}-${i}`}
            class={[
              "bless-cascade__option",
              active[col] === i ? "bless-cascade__option--active" : "",
              trail[col] === i ? "bless-cascade__option--open" : "",
              o.value === value ? "bless-cascade__option--selected" : "",
              o.disabled ? "bless-cascade__option--disabled" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            role="option"
            aria-selected={o.value === value}
            aria-disabled={o.disabled || undefined}
            onmouseenter={() => {
              if (o.disabled) return;
              active = [...active.slice(0, col), i];
              if (o.children?.length) enter(col, i);
            }}
            onclick={() => pick(col, i)}
          >
            <span class="bless-cascade__label">{o.label}</span>
            {#if o.children?.length}
              <span class="bless-cascade__more" aria-hidden="true">›</span>
            {/if}
          </div>
        {/each}
      </div>
    {/each}
  </div>
</BlessPopover>
