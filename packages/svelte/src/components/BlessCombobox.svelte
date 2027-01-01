<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  import type { BlessOption } from "@blessing-ui/core/helpers/select";

  export type { BlessOption };

  export interface BlessComboboxLabels {
    remove: (name: string) => string;
    create: (name: string) => string;
  }

  export interface BlessComboboxProps<
    T extends string | number = string | number,
  > extends BlessExpressionOptions {
    id?: string;
    options: BlessOption<T>[];
    value?: T | T[] | undefined;
    placeholder?: string;
    multiple?: boolean;
    /** allow creating a new option from the query; fires `oncreate` */
    creatable?: boolean;
    disabled?: boolean;
    invalid?: boolean;
    emptyText?: string;
    size?: "sm" | "md" | "lg";
    /** accessible name when there is no <label for> */
    label?: string;
    labels?: Partial<BlessComboboxLabels>;
    class?: string;
    onchange?: (value: T | T[] | undefined) => void;
    oncreate?: (label: string) => void;
    /** the query as the user types — bind `options` to a fetched list for server-side search */
    onsearch?: (query: string) => void;
    option?: Snippet<[{ option: BlessOption<T> }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts" generics="T extends string | number = string | number">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/field.css";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { isComposing } from "@blessing-ui/core/utils/ime";
  import { useFieldId, useFieldState } from "../runes/useFieldId.svelte";
  import { useFloating } from "../runes/useFloating.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessBadge from "./BlessBadge.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import "@blessing-ui/core/styles/components/BlessCombobox.css";

  let {
    expression,
    expressionMotion,
    id: idProp,
    options,
    value = $bindable<T | T[] | undefined>(),
    placeholder,
    multiple = false,
    creatable = false,
    disabled = false,
    invalid = false,
    emptyText = "No results.",
    size = "md",
    label,
    labels,
    class: className = "",
    onchange,
    oncreate,
    onsearch,
    option,
    ...rest
  }: BlessComboboxProps<T> = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessCombobox");
  const text = $derived<BlessComboboxLabels>({
    remove: (n: string) => `Remove ${n}`,
    create: (n: string) => `Create “${n}”`,
    ...(pack() as Partial<BlessComboboxLabels>),
    ...labels,
  });

  const uid = $props.id();
  const getId = useFieldId(() => idProp, uid);
  const id = $derived(getId());
  const fs = useFieldState();

  let query = $state("");
  let open = $state(false);
  let active = $state(0);
  let anchor = $state<HTMLElement | undefined>();
  let panel = $state<HTMLElement | undefined>();
  let input = $state<HTMLInputElement | undefined>();

  const floating = useFloating(
    () => anchor,
    () => panel,
    () => open,
    { placement: "bottom-start", offset: 4 },
  );

  const selected = $derived<T[]>(Array.isArray(value) ? value : value === undefined ? [] : [value]);
  const labelOf = (v: T) => options.find((o) => o.value === v)?.label ?? String(v);
  const filtered = $derived.by(() => {
    const q = query.trim().toLowerCase();
    return options.filter((o) => !q || o.label.toLowerCase().includes(q));
  });
  const canCreate = $derived(
    Boolean(
      creatable &&
      query.trim() &&
      !options.some((o) => o.label.toLowerCase() === query.trim().toLowerCase()),
    ),
  );
  const activeId = $derived(
    filtered[active] ? `${id}-opt-${active}` : canCreate ? `${id}-create` : undefined,
  );
  const panelStyle = $derived(
    anchor ? `${floating.styleText};width:${anchor.offsetWidth}px` : floating.styleText,
  );

  $effect(() => {
    void filtered;
    active = 0;
  });

  $effect(() => {
    const o = open;
    const el = panel;
    if (!el || typeof el.showPopover !== "function") return;
    tick().then(() => {
      if (o && !el.matches(":popover-open")) el.showPopover();
      else if (!o && el.matches(":popover-open")) el.hidePopover();
    });
  });

  // single: reflect selection into the input text when closed
  $effect(() => {
    const sel = selected;
    const o = open;
    if (!multiple && !o) {
      query = sel[0] !== undefined ? labelOf(sel[0]) : "";
    }
  });

  function pick(v: T) {
    if (multiple) {
      const cur = selected;
      const next = cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v];
      value = next;
      onchange?.(next);
      query = "";
      input?.focus();
    } else {
      value = v;
      onchange?.(v);
      open = false;
    }
  }

  function create() {
    const created = query.trim();
    if (!created) return;
    oncreate?.(created);
    query = "";
    if (!multiple) open = false;
  }

  function remove(v: T) {
    const next = selected.filter((x) => x !== v);
    value = next;
    onchange?.(next);
  }

  /** single: empty text on leaving clears the choice. Before, the old choice came back. */
  function clearIfEmpty() {
    if (!multiple && !query.trim() && value !== undefined) {
      value = undefined;
      onchange?.(undefined);
    }
  }

  function onKey(e: KeyboardEvent) {
    if (isComposing(e)) return;
    const n = filtered.length + (canCreate ? 1 : 0);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      open = true;
      active = (active + 1) % Math.max(1, n);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      active = (active - 1 + n) % Math.max(1, n);
    } else if (e.key === "Enter") {
      if (!open) return;
      e.preventDefault();
      const o = filtered[active];
      // Enter on a disabled option does nothing: it must not create a new one
      if (o && !o.disabled) pick(o.value);
      else if (!o && canCreate) create();
    } else if (e.key === "Escape") {
      // claim the key while the list is open, so an enclosing dialog doesn't close with it
      if (open) e.preventDefault();
      clearIfEmpty();
      open = false;
    } else if (e.key === "Backspace" && multiple && !query && selected.length) {
      remove(selected.at(-1)!);
    }
  }

  function onBlur(e: FocusEvent) {
    if (panel?.contains(e.relatedTarget as Node | null)) return;
    clearIfEmpty();
    open = false;
  }

  function onFieldClick() {
    input?.focus();
    open = true;
  }

  function onInput(e: Event) {
    open = true;
    onsearch?.((e.currentTarget as HTMLInputElement).value);
  }
</script>

<div
  class={[
    "bless-combobox",
    `bless-combobox--${size}`,
    open ? "bless-combobox--open" : "",
    invalid || fs.invalid ? "bless-combobox--invalid" : "",
    disabled ? "bless-combobox--disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <div bind:this={anchor} class="bless-combobox__field bless-lean--field" onclick={onFieldClick}>
    {#if multiple}
      {#each selected as v (String(v))}
        <BlessBadge color="text" class="bless-combobox__chip">
          {labelOf(v)}
          <button
            type="button"
            class="bless-combobox__chip-x"
            aria-label={text.remove(labelOf(v))}
            tabindex="-1"
            onclick={(e) => {
              e.stopPropagation();
              remove(v);
              input?.focus();
            }}
          >
            <BlessIcon name="close" size="2xs" />
          </button>
        </BlessBadge>
      {/each}
    {/if}
    <input
      bind:this={input}
      {id}
      bind:value={query}
      type="text"
      class="bless-combobox__input"
      role="combobox"
      aria-label={label}
      placeholder={multiple && selected.length ? "" : placeholder}
      {disabled}
      aria-autocomplete="list"
      aria-expanded={open}
      aria-controls="{id}-list"
      aria-activedescendant={open ? activeId : undefined}
      aria-invalid={invalid || fs.invalid || undefined}
      aria-describedby={fs.describedby}
      autocomplete="off"
      onfocus={() => {
        open = true;
      }}
      oninput={onInput}
      onkeydown={onKey}
      onblur={onBlur}
    />
    <span class="bless-combobox__chevron" aria-hidden="true"></span>
  </div>
  <div bind:this={panel} popover="manual" class="bless-combobox__panel" style={panelStyle}>
    <div
      id="{id}-list"
      role="listbox"
      aria-multiselectable={multiple || undefined}
      class="bless-combobox__list"
      tabindex="-1"
    >
      {#each filtered as o, i (String(o.value))}
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <div
          id="{id}-opt-{i}"
          role="option"
          tabindex="-1"
          class={[
            "bless-combobox__option",
            i === active ? "bless-combobox__option--active" : "",
            selected.includes(o.value) ? "bless-combobox__option--selected" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-selected={selected.includes(o.value)}
          aria-disabled={o.disabled || undefined}
          onmousedown={(e) => e.preventDefault()}
          onmousemove={() => {
            active = i;
          }}
          onclick={() => {
            if (!o.disabled) pick(o.value);
          }}
        >
          <span class="bless-combobox__check" aria-hidden="true">
            {#if selected.includes(o.value)}
              <BlessIcon name="check" size="xs" />
            {/if}
          </span>
          {#if option}
            {@render option({ option: o })}
          {:else}
            {o.label}
          {/if}
        </div>
      {/each}
      {#if canCreate}
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <div
          id="{id}-create"
          role="option"
          tabindex="-1"
          class={[
            "bless-combobox__option",
            "bless-combobox__option--create",
            active === filtered.length ? "bless-combobox__option--active" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-selected="false"
          onmousedown={(e) => e.preventDefault()}
          onmousemove={() => {
            active = filtered.length;
          }}
          onclick={create}
        >
          <span class="bless-combobox__check" aria-hidden="true">
            <BlessIcon name="plus" size="xs" />
          </span>{text.create(query.trim())}
        </div>
      {/if}
      {#if !filtered.length && !canCreate}
        <p class="bless-combobox__empty">{emptyText}</p>
      {/if}
    </div>
  </div>
</div>
