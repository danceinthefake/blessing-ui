<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessMentionOption {
    value: string;
    label: string;
    hint?: string;
  }

  export interface BlessMentionProps extends BlessExpressionOptions {
    options: BlessMentionOption[] | Record<string, BlessMentionOption[]>;
    triggers?: string[];
    limit?: number;
    label?: string;
    value?: string;
    class?: string;
    onselect?: (option: BlessMentionOption, trigger: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { isComposing } from "@blessing-ui/core/utils/ime";
  import { useFloating } from "../runes/useFloating.svelte";
  import BlessTextarea from "./BlessTextarea.svelte";
  import "@blessing-ui/core/styles/components/BlessMention.css";

  let {
    expression,
    expressionMotion,
    options,
    triggers = ["@"],
    limit = 8,
    label = "Suggestions",
    value = $bindable(""),
    class: className = "",
    onselect,
    ...rest
  }: BlessMentionProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const id = $props.id();
  let root = $state<HTMLElement | undefined>();
  let panel = $state<HTMLElement | undefined>();
  let open = $state(false);
  let active = $state(0);
  let at = $state({ trigger: "", query: "", start: 0 });

  const floating = useFloating(
    () => root,
    () => panel,
    () => open,
    { placement: "bottom-start", offset: 4 },
  );

  const keys = $derived(Array.isArray(options) ? triggers : Object.keys(options));
  const matches = $derived.by(() => {
    const list = Array.isArray(options) ? options : (options[at.trigger] ?? []);
    const q = at.query.toLowerCase();
    return list
      .filter((o) => !q || o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q))
      .slice(0, limit);
  });

  const panelStyle = $derived(
    root
      ? `${floating.styleText};min-width:${Math.min(root.offsetWidth, 280)}px`
      : floating.styleText,
  );

  function field() {
    return root?.querySelector("textarea") ?? null;
  }

  function close() {
    open = false;
  }

  function detect() {
    const el = field();
    if (!el || el.selectionStart !== el.selectionEnd) return close();
    const caret = el.selectionStart ?? 0;
    const before = el.value.slice(0, caret);
    const m = /(^|\s)(\S)([^\s]*)$/.exec(before);
    if (!m || !keys.includes(m[2]!)) return close();
    const next = { trigger: m[2]!, query: m[3]!, start: caret - m[2]!.length - m[3]!.length };
    if (next.trigger !== at.trigger || next.query !== at.query) active = 0;
    at = next;
    open = matches.length > 0;
  }

  function check() {
    tick().then(detect);
  }

  function pick(o: BlessMentionOption) {
    const el = field();
    if (!el) return;
    const { trigger, start } = at;
    const ins = `${trigger}${o.value} `;
    const caret = el.selectionStart ?? 0;
    value = el.value.slice(0, start) + ins + el.value.slice(caret);
    onselect?.(o, trigger);
    close();
    tick().then(() => {
      el.focus();
      el.setSelectionRange(start + ins.length, start + ins.length);
    });
  }

  function onKey(e: KeyboardEvent) {
    if (!open || isComposing(e)) return;
    const n = matches.length;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      active = (active + (e.key === "ArrowDown" ? 1 : n - 1)) % n;
    } else if (e.key === "Enter" || e.key === "Tab") {
      e.preventDefault();
      const hit = matches[active];
      if (hit) pick(hit);
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close();
    }
  }

  $effect(() => {
    const o = open;
    const el = panel;
    tick().then(() => {
      if (!el || typeof el.showPopover !== "function") return;
      if (o && !el.matches(":popover-open")) el.showPopover();
      else if (!o && el.matches(":popover-open")) el.hidePopover();
    });
  });
</script>

<div
  bind:this={root}
  class={["bless-mention", className].filter(Boolean).join(" ")}
  oninput={check}
  onkeydown={onKey}
  onkeyup={(e) => (e.key === "ArrowLeft" || e.key === "ArrowRight" ? check() : undefined)}
  onclick={check}
  onfocusout={close}
  {...expressionFrame()}
>
  <BlessTextarea
    bind:value
    role="combobox"
    aria-autocomplete="list"
    aria-haspopup="listbox"
    aria-expanded={open}
    aria-controls={`${id}-list`}
    aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
    {...rest}
  />
  <div bind:this={panel} popover="manual" class="bless-mention__panel" style={panelStyle}>
    <div id={`${id}-list`} role="listbox" aria-label={label} class="bless-mention__list">
      {#each open ? matches : [] as o, i (o.value)}
        <!-- svelte-ignore a11y_interactive_supports_focus, a11y_click_events_have_key_events (the text field owns focus through aria-activedescendant and handles the keys; the click is for the pointer) -->
        <div
          id={`${id}-opt-${i}`}
          role="option"
          class={["bless-mention__option", i === active ? "bless-mention__option--active" : ""]
            .filter(Boolean)
            .join(" ")}
          aria-selected={i === active}
          onmousedown={(e) => e.preventDefault()}
          onclick={() => pick(o)}
          onmousemove={() => (active = i)}
        >
          <span>{o.label}</span>
          {#if o.hint}<small>{o.hint}</small>{/if}
        </div>
      {/each}
    </div>
  </div>
</div>
