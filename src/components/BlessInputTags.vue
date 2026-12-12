<template>
  <div
    class="bless-tags bless-lean--field"
    :class="{
      'bless-tags--disabled': disabled,
      'bless-tags--invalid': invalid || fs.invalid.value,
    }"
    @click="input?.focus()"
  >
    <ul v-if="model.length" class="bless-tags__list" role="list">
      <li v-for="(t, i) in model" :key="t + i" class="bless-tags__item" role="listitem">
        <BlessChip :label="t" size="sm" :removable="!disabled" @remove="remove(i, true)" />
      </li>
    </ul>
    <input
      v-bind="$attrs"
      :id="id()"
      ref="input"
      v-model="draft"
      type="text"
      class="bless-tags__input"
      :placeholder="model.length ? '' : placeholder"
      :disabled
      :aria-label="label ?? (fs.inField ? undefined : 'Tags')"
      :aria-invalid="invalid || fs.invalid.value || undefined"
      :aria-describedby="joinIds(fs.describedby.value, $attrs['aria-describedby'] as string)"
      @keydown="onKey"
      @blur="add()"
    />
    <template v-if="name">
      <input v-for="(t, i) in model" :key="i" type="hidden" :name :value="t" />
    </template>
    <span class="bless-tags__live bless-sr" aria-live="polite">{{ said }}</span>
  </div>
</template>

<script setup lang="ts">
import "./sr.css";
import { computed, ref, watch } from "vue";
import { isComposing } from "../composables/ime";
import { joinIds, useFieldId, useFieldState } from "../composables/useFieldId";
import { useLabelPack } from "../composables/useLabels";
import BlessChip from "./BlessChip.vue";

defineOptions({ name: "BlessInputTags", inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    id?: string;
    placeholder?: string;
    /** submitted with the form, one value per tag */
    name?: string;
    /** keys (Enter) or characters (,) that commit the draft; characters also split a paste */
    separators?: string[];
    max?: number;
    disabled?: boolean;
    invalid?: boolean;
    label?: string;
    /** allow the same tag twice */
    duplicates?: boolean;
    /** what a screen reader hears after a change */
    labels?: Partial<{ added: (tags: string) => string; removed: (tag: string) => string }>;
  }>(),
  { separators: () => ["Enter", ","] },
);
const pack = useLabelPack("BlessInputTags");
const labelText = computed(() => ({
  added: (t: string) => `Added ${t}`,
  removed: (t: string) => `Removed ${t}`,
  ...pack(),
  ...props.labels,
}));
const model = defineModel<string[]>({ default: () => [] });
const id = useFieldId(props);
const fs = useFieldState();
const draft = ref("");
const input = ref<HTMLInputElement>();
const said = ref(""); // live region: adds and removes are otherwise silent
const chars = computed(() => props.separators.filter((x) => x.length === 1));
const split = (v: string) =>
  chars.value.length
    ? v.split(new RegExp(`[${chars.value.join("").replace(/[\]\\^-]/g, "\\$&")}]`))
    : [v];

function add(text = draft.value) {
  const next = [...model.value];
  for (const raw of split(text)) {
    const v = raw.trim();
    if (!v || (props.max != null && next.length >= props.max)) continue;
    if (!props.duplicates && next.includes(v)) continue;
    next.push(v);
  }
  draft.value = "";
  if (next.length === model.value.length) return;
  said.value = labelText.value.added(next.slice(model.value.length).join(", "));
  model.value = next;
}
// phone keyboards send key "Unidentified", and a paste arrives whole: split on the characters
// as the text changes; the last piece stays as the draft
watch(draft, (v) => {
  const parts = split(v);
  if (parts.length < 2) return;
  const rest = parts.pop()!;
  add(parts.join(chars.value[0]));
  draft.value = rest.trimStart();
});
function remove(i: number, refocus = false) {
  said.value = labelText.value.removed(model.value[i]!);
  model.value = model.value.filter((_, k) => k !== i);
  if (refocus) input.value?.focus();
}
function onKey(e: KeyboardEvent) {
  if (isComposing(e)) return;
  if (props.separators.includes(e.key)) {
    e.preventDefault();
    add();
  } else if (e.key === "Backspace" && !draft.value && model.value.length)
    remove(model.value.length - 1);
}
</script>

<style>
.bless-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--bless-space-1);
  min-height: 40px;
  padding: var(--bless-space-1) 2px;
  background: transparent; /* a line you write on, not a box */
  border-radius: 0;
  border-bottom: calc(1.5 * var(--bless-border-width)) solid
    color-mix(in srgb, var(--bless-color-text-muted) 55%, transparent);
  font-family: var(--bless-font-sans);
  color: var(--bless-color-text);
  cursor: text;
  transition: border-color var(--bless-duration-base) var(--bless-ease-out);
}
.bless-tags:focus-within {
  border-bottom-color: var(--bless-color-accent-text);
}
.bless-tags--invalid {
  border-bottom-color: var(--bless-color-danger);
}
/* the list and its items don't box: chips wrap in the field's own flex row */
.bless-tags__list,
.bless-tags__item {
  display: contents;
}
/* the field already leans: a chip inside adds no lean of its own (its content still
   counter-skews, so the text stands upright). It keeps its surface fill — the field is a line,
   not a box, so a page-coloured chip would vanish */
.bless-tags .bless-chip {
  transform: none;
}
.bless-tags__input {
  flex: 1;
  min-width: 80px;
  padding: var(--bless-space-1);
  border: 0;
  background: transparent;
  font: inherit;
  color: inherit;
  outline: 0;
}
.bless-tags__input::placeholder {
  color: var(--bless-color-text-muted);
}
.bless-tags--disabled {
  opacity: 0.4;
  pointer-events: none;
}
</style>
