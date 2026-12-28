<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  import type { BlessOption } from "@blessing-ui/core/helpers/select";

  export type { BlessOption };

  export interface BlessListboxProps<
    T extends string | number = string | number,
  > extends BlessExpressionOptions {
    id?: string;
    /** submitted with the form, one value per selected option */
    name?: string;
    options: BlessOption<T>[];
    value?: T | T[] | undefined;
    multiple?: boolean;
    disabled?: boolean;
    label?: string;
    /** visible rows before scrolling; 0 = no limit */
    rows?: number;
    class?: string;
    onchange?: (value: T | T[] | undefined) => void;
    children?: Snippet<[{ option: BlessOption<T>; selected: boolean }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts" generics="T extends string | number = string | number">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { untrack } from "svelte";
  import { useFieldId, useFieldState } from "../runes/useFieldId.svelte";
  import "@blessing-ui/core/styles/components/BlessListbox.css";

  let {
    expression,
    expressionMotion,
    id: idProp,
    name,
    options,
    value = $bindable<T | T[] | undefined>(),
    multiple = false,
    disabled = false,
    label,
    rows = 0,
    class: className = "",
    onchange,
    children,
    ...rest
  }: BlessListboxProps<T> = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const uid = $props.id();
  const getId = useFieldId(() => idProp, uid);
  const id = $derived(getId());
  const fs = useFieldState();
  let root = $state<HTMLElement | undefined>();

  const enabled = $derived(options.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0));

  function isSelected(v: T) {
    return Array.isArray(value) ? value.includes(v) : value === v;
  }

  const selected = $derived(options.filter((o) => isSelected(o.value)));

  // start on the (first) selected option, else the first enabled one — never a disabled row
  let active = $state<number | undefined>(undefined);
  const currentActive = $derived.by(() => {
    if (active !== undefined) return active;
    const selectedIdx = options.findIndex((o) => !o.disabled && isSelected(o.value));
    return Math.max(selectedIdx, enabled[0] ?? 0);
  });

  // options can change under it (a PickList move): keep the active row on an enabled option
  $effect(() => {
    const list = enabled;
    untrack(() => {
      const cur = currentActive;
      if (!list.includes(cur)) {
        active = list.find((i) => i > cur) ?? list.at(-1) ?? 0;
      }
    });
  });

  let typed = "";
  let timer: ReturnType<typeof setTimeout> | undefined;

  $effect(() => {
    return () => {
      clearTimeout(timer);
    };
  });

  function pick(i: number) {
    const o = options[i];
    if (!o || o.disabled || disabled) return;
    active = i;
    if (multiple) {
      const cur = Array.isArray(value) ? value : [];
      const next = cur.includes(o.value) ? cur.filter((v) => v !== o.value) : [...cur, o.value];
      value = next;
      onchange?.(next);
    } else {
      value = o.value;
      onchange?.(o.value);
    }
  }

  function reveal(index: number) {
    root?.querySelector<HTMLElement>(`[data-i="${index}"]`)?.scrollIntoView?.({ block: "nearest" });
  }

  function move(d: number) {
    const list = enabled;
    const at = list.indexOf(currentActive);
    const next = list[Math.max(0, Math.min(list.length - 1, (at < 0 ? 0 : at) + d))];
    if (next != null) {
      active = next;
      reveal(next);
    }
  }

  function onKey(e: KeyboardEvent) {
    const list = enabled;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        move(1);
        break;
      case "ArrowUp":
        e.preventDefault();
        move(-1);
        break;
      case "Home": {
        e.preventDefault();
        const next = list[0] ?? 0;
        active = next;
        reveal(next);
        break;
      }
      case "End": {
        e.preventDefault();
        const next = list.at(-1) ?? 0;
        active = next;
        reveal(next);
        break;
      }
      case " ":
      case "Enter":
        e.preventDefault();
        pick(currentActive);
        break;
      default:
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
          typed += e.key.toLowerCase();
          clearTimeout(timer);
          timer = setTimeout(() => {
            typed = "";
          }, 500);
          const hit = list.find((i) => options[i]?.label.toLowerCase().startsWith(typed));
          if (hit != null) {
            active = hit;
            reveal(hit);
          }
        }
    }
  }
</script>

<div
  {id}
  bind:this={root}
  class={["bless-listbox", disabled ? "bless-listbox--disabled" : "", className]
    .filter(Boolean)
    .join(" ")}
  role="listbox"
  tabindex={disabled ? -1 : 0}
  aria-label={label}
  aria-labelledby={label ? undefined : fs.labelledby}
  aria-describedby={fs.describedby}
  aria-invalid={fs.invalid || undefined}
  aria-multiselectable={multiple || undefined}
  aria-activedescendant={`${uid}-${currentActive}`}
  aria-disabled={disabled || undefined}
  style={rows ? `--_rows:${rows}` : undefined}
  onkeydown={onKey}
  {...rest}
  {...expressionFrame()}
>
  {#each options as o, i (String(o.value))}
    {@const sel = isSelected(o.value)}
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <div
      id={`${uid}-${i}`}
      class={[
        "bless-listbox__option",
        i === currentActive ? "bless-listbox__option--active" : "",
        sel ? "bless-listbox__option--selected" : "",
        o.disabled ? "bless-listbox__option--disabled" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      role="option"
      tabindex={-1}
      aria-selected={sel}
      aria-disabled={o.disabled || undefined}
      data-i={i}
      onclick={() => pick(i)}
      onmousemove={() => {
        if (!o.disabled) active = i;
      }}
    >
      {#if multiple}
        <span class="bless-listbox__check" aria-hidden="true">{sel ? "✓" : ""}</span>
      {/if}
      {#if children}
        {@render children({ option: o, selected: sel })}
      {:else}
        {o.label}
      {/if}
    </div>
  {/each}
  {#if name}
    {#each selected as o (String(o.value))}
      <input type="hidden" {name} value={o.value} />
    {/each}
  {/if}
</div>
