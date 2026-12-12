<template>
  <div
    class="bless-number bless-lean--field"
    :class="[
      `bless-number--${size}`,
      { 'bless-number--disabled': disabled, 'bless-number--invalid': invalid || fs.invalid.value },
    ]"
  >
    <button
      v-if="buttons"
      type="button"
      class="bless-number__btn"
      :aria-label="text.decrease"
      :disabled="disabled || (min != null && (model ?? 0) <= min)"
      tabindex="-1"
      @click="nudge(-1)"
    >
      −
    </button>
    <span v-if="prefix" class="bless-number__affix">{{ prefix }}</span>
    <input
      v-bind="$attrs"
      :id="id()"
      type="text"
      inputmode="decimal"
      class="bless-number__control"
      :value="focused ? draft : shown"
      :disabled
      :aria-label="label"
      :aria-invalid="invalid || fs.invalid.value || undefined"
      :aria-describedby="joinIds(fs.describedby.value, $attrs['aria-describedby'] as string)"
      role="spinbutton"
      :aria-valuenow="model ?? undefined"
      :aria-valuetext="valuetext"
      :aria-valuemin="min"
      :aria-valuemax="max"
      @focus="onFocus"
      @blur="onBlur"
      @input="onInput"
      @keydown="onKey"
    />
    <input v-if="name" type="hidden" :name :value="model ?? ''" />
    <span v-if="suffix" class="bless-number__affix">{{ suffix }}</span>
    <button
      v-if="buttons"
      type="button"
      class="bless-number__btn"
      :aria-label="text.increase"
      :disabled="disabled || (max != null && (model ?? 0) >= max)"
      tabindex="-1"
      @click="nudge(1)"
    >
      +
    </button>
  </div>
</template>

<script setup lang="ts">
import { useLabelPack } from "../composables/useLabels";
import { computed, ref, watch } from "vue";
import { joinIds, useFieldId, useFieldState } from "../composables/useFieldId";

defineOptions({ name: "BlessInputNumber", inheritAttrs: false });
const pack = useLabelPack("BlessInputNumber");

const props = withDefaults(
  defineProps<{
    id?: string;
    /** submitted with the form as the plain number, not the formatted text */
    name?: string;
    min?: number;
    max?: number;
    step?: number;
    /** ± buttons */
    buttons?: boolean;
    prefix?: string;
    suffix?: string;
    /** Intl.NumberFormat options used while not focused */
    format?: Intl.NumberFormatOptions;
    locale?: string;
    size?: "sm" | "md" | "lg";
    disabled?: boolean;
    invalid?: boolean;
    label?: string;
    /** names of the − and + buttons */
    labels?: Partial<{ decrease: string; increase: string }>;
  }>(),
  { step: 1, buttons: true, size: "md" },
);
const text = computed(() => ({
  decrease: "Decrease",
  increase: "Increase",
  ...pack(),
  ...props.labels,
}));
const model = defineModel<number | null>({ default: null });
const id = useFieldId(props);
const fs = useFieldState();
const focused = ref(false);
const fmt = computed(() => new Intl.NumberFormat(props.locale, props.format));
/** the locale's decimal mark: typed and shown while editing */
const dec = computed(
  () =>
    new Intl.NumberFormat(props.locale).formatToParts(1.1).find((p) => p.type === "decimal")
      ?.value ?? ".",
);
const plain = (v: number | null) => (v == null ? "" : String(v).replace(".", dec.value));
// While a person types, the box keeps their text: "1." and "-" are steps on the way to a number,
// and the number alone would drop the point or the sign.
const draft = ref("");
const shown = computed(() =>
  model.value == null ? "" : props.format ? fmt.value.format(model.value) : plain(model.value),
);
const valuetext = computed(() =>
  model.value == null
    ? undefined
    : [props.prefix, props.format ? fmt.value.format(model.value) : model.value, props.suffix]
        .filter((x) => x != null && x !== "")
        .join(" "),
);
const decimals = computed(() => (String(props.step).split(".")[1] ?? "").length);
/** steps count from `min` (as in HTML), rounded to the step's decimals so 0.1 × 3 is 0.3 */
function clamp(v: number) {
  const base = props.min ?? 0;
  const snapped = Number(
    (base + Math.round((v - base) / props.step) * props.step).toFixed(decimals.value),
  );
  return Math.min(props.max ?? Infinity, Math.max(props.min ?? -Infinity, snapped));
}
function parse(text: string): number | null {
  let raw = text;
  if (dec.value !== ".") raw = raw.replaceAll(".", "").replace(dec.value, ".");
  raw = /^-?\d*\.?\d*/.exec(raw.replace(/[^\d.-]/g, ""))![0];
  return /\d/.test(raw) ? Number(raw) : null;
}
function onInput(e: Event) {
  draft.value = (e.target as HTMLInputElement).value;
  model.value = parse(draft.value);
}
// a value that did not come from the typed text, such as an arrow key or the parent, replaces it
watch(model, (v) => {
  if (v !== parse(draft.value)) draft.value = plain(v);
});
function onFocus() {
  draft.value = plain(model.value);
  focused.value = true;
}
function onBlur() {
  focused.value = false;
  if (model.value != null) model.value = clamp(model.value);
}
const nudge = (d: number) =>
  (model.value = clamp((model.value ?? props.min ?? 0) + d * props.step));
/** spinbutton keys: arrows one step, Page keys ten, Home/End to the bounds when set */
function onKey(e: KeyboardEvent) {
  const by = ({ ArrowUp: 1, ArrowDown: -1, PageUp: 10, PageDown: -10 } as Record<string, number>)[
    e.key
  ];
  const to = e.key === "Home" ? props.min : e.key === "End" ? props.max : undefined;
  if (by) nudge(by);
  else if (to != null) model.value = to;
  else return;
  e.preventDefault();
}
</script>

<style>
.bless-number {
  --_h: 40px;
  display: inline-flex;
  align-items: stretch;
  height: var(--_h);
  background: transparent; /* a line you write on, not a box */
  border-radius: 0;
  border-bottom: calc(1.5 * var(--bless-border-width)) solid
    color-mix(in srgb, var(--bless-color-text-muted) 55%, transparent);
  font-family: var(--bless-font-sans);
  color: var(--bless-color-text);
  transition: border-color var(--bless-duration-base) var(--bless-ease-out);
}
.bless-number--sm {
  --_h: 32px;
}
.bless-number--lg {
  --_h: 48px;
}
.bless-number:focus-within {
  border-bottom-color: var(--bless-color-accent-text);
}
.bless-number--invalid {
  border-bottom-color: var(--bless-color-danger);
}
.bless-number__control {
  width: 6em;
  min-width: 0;
  padding: 0 var(--bless-space-2);
  border: 0;
  background: transparent;
  font: inherit;
  font-variant-numeric: tabular-nums;
  text-align: end;
  color: inherit;
  outline: 0;
}
.bless-number__affix {
  display: inline-flex;
  align-items: center;
  padding: 0 var(--bless-space-2);
  font-size: var(--bless-text-sm);
  color: var(--bless-color-text-muted);
}
.bless-number__btn {
  width: var(--_h);
  border: 0;
  background: transparent;
  color: var(--bless-color-text-muted);
  font: inherit;
  font-size: var(--bless-text-md);
  cursor: pointer;
}
/* hover is attention, not a choice: ink */
.bless-number__btn:hover:not(:disabled) {
  color: var(--bless-color-text);
}
.bless-number__btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}
.bless-number--disabled {
  opacity: 0.4;
  pointer-events: none;
}
</style>
