<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessDatePickerLabels {
    clear: string;
  }

  export interface BlessDatePickerProps extends BlessExpressionOptions {
    id?: string;
    range?: boolean;
    min?: string;
    max?: string;
    placeholder?: string;
    locale?: string;
    disabled?: boolean;
    invalid?: boolean;
    nativeOnTouch?: boolean;
    size?: "sm" | "md" | "lg";
    labels?: Partial<BlessDatePickerLabels>;
    value?: string | [string, string] | undefined;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { fromISO } from "@blessing-ui/core/utils/date";
  import { useFieldId, useFieldState } from "../runes/useFieldId.svelte";
  import { useFloating } from "../runes/useFloating.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessCalendar from "./BlessCalendar.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import "@blessing-ui/core/styles/components/BlessDatePicker.css";

  let {
    expression,
    expressionMotion,
    id: idProp,
    range = false,
    min,
    max,
    placeholder = "Select date",
    locale = "ja-JP",
    disabled = false,
    invalid = false,
    nativeOnTouch = true,
    size = "md",
    labels,
    value = $bindable<string | [string, string] | undefined>(),
    class: className = "",
    ...rest
  }: BlessDatePickerProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessDatePicker");
  const words = $derived({
    clear: "Clear date",
    ...pack(),
    ...labels,
  });

  const generatedId = $props.id();
  const getId = useFieldId(() => idProp, generatedId);
  const fieldId = $derived(getId());
  const fs = useFieldState();

  let open = $state(false);
  let anchor = $state<HTMLElement | undefined>();
  let panel = $state<HTMLElement | undefined>();

  const floating = useFloating(
    () => anchor,
    () => panel,
    () => open,
    () => ({ placement: "bottom-start", offset: 4 }),
  );

  let coarse = $state(false);
  $effect(() => {
    coarse = matchMedia("(pointer: coarse)").matches;
  });

  const useNative = $derived(nativeOnTouch && !range && coarse);
  const fmt = $derived(new Intl.DateTimeFormat(locale, { dateStyle: "medium" }));
  const displayText = $derived.by(() => {
    if (!value) return "";
    if (Array.isArray(value))
      return `${fmt.format(fromISO(value[0]))} – ${fmt.format(fromISO(value[1]))}`;
    return fmt.format(fromISO(value));
  });

  function close() {
    open = false;
    anchor?.focus();
  }

  $effect(() => {
    const o = open;
    const el = panel;
    if (!el || typeof el.showPopover !== "function") return;
    tick().then(() => {
      if (o && !el.matches(":popover-open")) el.showPopover();
      else if (!o && el.matches(":popover-open")) el.hidePopover();
      if (o) tick().then(() => el.querySelector<HTMLElement>('[tabindex="0"]')?.focus());
    });
  });

  let lastValue = value;
  $effect(() => {
    const v = value;
    if (open && v !== lastValue && (!range || Array.isArray(v))) close();
    lastValue = v;
  });

  function clear() {
    value = undefined;
    anchor?.focus();
  }

  function onToggle(e: Event) {
    open = (e as ToggleEvent).newState === "open";
  }
</script>

<div
  class={[
    "bless-datepicker",
    `bless-datepicker--${size}`,
    invalid || fs.invalid ? "bless-datepicker--invalid" : "",
    disabled ? "bless-datepicker--disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if useNative}
    <span class="bless-datepicker__field bless-lean--field">
      <input
        id={fieldId}
        bind:value={value as string}
        type="date"
        {min}
        {max}
        {disabled}
        class="bless-datepicker__native"
        aria-invalid={invalid || fs.invalid || undefined}
        aria-describedby={fs.describedby}
      />
    </span>
  {:else}
    <button
      bind:this={anchor}
      id={fieldId}
      type="button"
      class="bless-datepicker__trigger"
      {disabled}
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-describedby={fs.describedby}
      onclick={() => (open = !open)}
      onkeydown={(e) => {
        if (e.key === "Escape" && open) {
          e.preventDefault();
          open = false;
        }
      }}
    >
      <span class="bless-datepicker__icon" aria-hidden="true">▦</span>
      <span
        class={["bless-datepicker__text", !displayText ? "bless-datepicker__text--placeholder" : ""]
          .filter(Boolean)
          .join(" ")}
      >
        {displayText || placeholder}
      </span>
    </button>
    {#if displayText && !disabled}
      <button
        type="button"
        class="bless-datepicker__clear"
        aria-label={words.clear}
        onclick={clear}
      >
        <BlessIcon name="close" size="xs" />
      </button>
    {/if}
    <!-- svelte-ignore a11y_interactive_supports_focus (focus moves to a day inside the dialog, not to the dialog) -->
    <div
      bind:this={panel}
      popover="auto"
      class="bless-datepicker__panel"
      style={floating.styleText}
      role="dialog"
      aria-label={placeholder}
      ontoggle={onToggle}
      onkeydown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          e.preventDefault();
          close();
        }
      }}
    >
      <BlessCalendar bind:value {range} {min} {max} {locale} />
    </div>
  {/if}
</div>
