<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessInputTagsLabels {
    added: (tags: string) => string;
    removed: (tag: string) => string;
  }

  export interface BlessInputTagsProps extends BlessExpressionOptions {
    id?: string;
    value?: string[];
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
    labels?: Partial<BlessInputTagsLabels>;
    class?: string;
    "aria-describedby"?: string;
    onchange?: (value: string[]) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { isComposing } from "@blessing-ui/core/utils/ime";
  import { joinIds, useFieldId, useFieldState } from "../runes/useFieldId.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessChip from "./BlessChip.svelte";
  import "@blessing-ui/core/styles/components/BlessInputTags.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    id: idProp,
    value = $bindable<string[]>([]),
    placeholder,
    name,
    separators = ["Enter", ","],
    max,
    disabled = false,
    invalid = false,
    label,
    duplicates = false,
    labels,
    class: className = "",
    "aria-describedby": ariaDescribedby,
    onchange,
    ...rest
  }: BlessInputTagsProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessInputTags");
  const labelText = $derived<BlessInputTagsLabels>({
    added: (t: string) => `Added ${t}`,
    removed: (t: string) => `Removed ${t}`,
    ...(pack() as Partial<BlessInputTagsLabels>),
    ...labels,
  });

  const generatedId = $props.id();
  const fieldId = useFieldId(() => idProp, generatedId);
  const fs = useFieldState();
  let draft = $state("");
  let inputEl = $state<HTMLInputElement | undefined>();
  let said = $state("");

  const chars = $derived(separators.filter((x) => x.length === 1));
  const controlId = $derived(fieldId());
  const isInvalid = $derived(Boolean(invalid || fs.invalid));

  const split = (v: string) =>
    chars.length ? v.split(new RegExp(`[${chars.join("").replace(/[\]\\^-]/g, "\\$&")}]`)) : [v];

  function add(text = draft) {
    const next = [...value];
    for (const raw of split(text)) {
      const v = raw.trim();
      if (!v || (max != null && next.length >= max)) continue;
      if (!duplicates && next.includes(v)) continue;
      next.push(v);
    }
    draft = "";
    if (next.length === value.length) return;
    said = labelText.added(next.slice(value.length).join(", "));
    value = next;
    onchange?.(next);
  }

  $effect(() => {
    const v = draft;
    const parts = split(v);
    if (parts.length < 2) return;
    const restPart = parts.pop()!;
    add(parts.join(chars[0]));
    draft = restPart.trimStart();
  });

  function remove(i: number, refocus = false) {
    said = labelText.removed(value[i]!);
    value = value.filter((_, k) => k !== i);
    onchange?.(value);
    if (refocus) inputEl?.focus();
  }

  function onKey(e: KeyboardEvent) {
    if (isComposing(e)) return;
    if (separators.includes(e.key)) {
      e.preventDefault();
      add();
    } else if (e.key === "Backspace" && !draft && value.length) remove(value.length - 1);
  }
</script>

<div
  class={[
    "bless-tags",
    "bless-lean--field",
    disabled ? "bless-tags--disabled" : "",
    isInvalid ? "bless-tags--invalid" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  onclick={() => inputEl?.focus()}
  {...expressionFrame()}
>
  {#if value.length}
    <ul class="bless-tags__list" role="list">
      {#each value as t, i (t + i)}
        <li class="bless-tags__item" role="listitem">
          <BlessChip label={t} size="sm" removable={!disabled} onremove={() => remove(i, true)} />
        </li>
      {/each}
    </ul>
  {/if}
  <input
    {...rest}
    id={controlId}
    bind:this={inputEl}
    bind:value={draft}
    type="text"
    class="bless-tags__input"
    placeholder={value.length ? "" : placeholder}
    {disabled}
    aria-label={label ?? (fs.inField ? undefined : "Tags")}
    aria-invalid={isInvalid || undefined}
    aria-describedby={joinIds(fs.describedby, ariaDescribedby)}
    onkeydown={onKey}
    onblur={() => add()}
  />
  {#if name}
    {#each value as t, i (i)}
      <input type="hidden" {name} value={t} />
    {/each}
  {/if}
  <span class="bless-tags__live bless-sr" aria-live="polite">{said}</span>
</div>
