<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type {
    BlessQueryField,
    BlessQueryOp,
    BlessQueryRule,
  } from "@blessing-ui/core/helpers/query";

  export type { BlessQueryField, BlessQueryOp, BlessQueryRule };

  export interface BlessFilterBarProps extends BlessExpressionOptions {
    fields: BlessQueryField[];
    disabled?: boolean;
    rules?: BlessQueryRule[];
    labels?: Partial<Record<string, string>>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { isComposing } from "@blessing-ui/core/utils/ime";
  import { noValue, opKey, opsFor } from "@blessing-ui/core/helpers/query";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessInput from "./BlessInput.svelte";
  import BlessPopover from "./BlessPopover.svelte";
  import BlessSelect from "./BlessSelect.svelte";
  import "@blessing-ui/core/styles/components/BlessFilterBar.css";

  let {
    expression,
    expressionMotion,
    fields,
    disabled = false,
    rules = $bindable<BlessQueryRule[]>([]),
    labels,
    class: className = "",
    ...rest
  }: BlessFilterBarProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessFilterBar");
  const text = $derived({
    label: "Filters",
    add: "Add filter",
    clear: "Clear all",
    done: "Done",
    remove: "Remove filter",
    op: "Operator",
    value: "Value",
    eq: "is",
    neq: "is not",
    contains: "contains",
    starts: "starts with",
    lt: "is less than",
    lte: "is at most",
    gt: "is more than",
    gte: "is at least",
    empty: "is empty",
    notEmpty: "is not empty",
    before: "is before",
    onOrBefore: "is on or before",
    after: "is after",
    onOrAfter: "is on or after",
    ...(pack() as Record<string, string>),
    ...labels,
  });

  const words = $derived(text as Record<string, string>);
  let editing = $state<number | null>(null);
  let adding = $state(false);
  let addBtn = $state<HTMLElement | undefined>();

  const field = (name: string) => fields.find((f) => f.name === name);
  const opText = (r: BlessQueryRule) => words[opKey(field(r.field), r.op)];
  const valueText = (r: BlessQueryRule) => {
    if (noValue(r.op)) return "";
    const f = field(r.field);
    const v = f?.type === "select" ? f.options?.find((o) => o.value === r.value)?.label : r.value;
    return v || "…";
  };

  function patch(i: number, p: Partial<BlessQueryRule>) {
    rules = rules.map((r, j) => (j === i ? { ...r, ...p } : r));
  }

  function add(f: (typeof fields)[0]) {
    adding = false;
    rules = [...rules, { field: f.name, op: opsFor(f)[0]!, value: "" }];
    tick().then(() => (editing = rules.length - 1));
  }

  function remove(i: number) {
    editing = null;
    rules = rules.filter((_, j) => j !== i);
    tick().then(() => addBtn?.querySelector("button")?.focus());
  }
</script>

<div
  class={["bless-filterbar", className].filter(Boolean).join(" ")}
  role="group"
  aria-label={text.label}
  {...rest}
  {...expressionFrame()}
>
  {#if rules.length}
    <ul role="list" class="bless-filterbar__list">
      {#each rules as r, i (i)}
        <li class="bless-filterbar__chip">
          <BlessPopover
            open={editing === i}
            onchange={(o) => (editing = o ? i : editing === i ? null : editing)}
            placement="bottom-start"
            title={field(r.field)?.label ?? r.field}
          >
            {#snippet anchor()}
              <button type="button" class="bless-filterbar__edit" {disabled}>
                <span class="bless-filterbar__field">{field(r.field)?.label ?? r.field}</span>
                {opText(r)}
                {#if !noValue(r.op)}
                  <strong>{valueText(r)}</strong>
                {/if}
              </button>
            {/snippet}
            <div class="bless-filterbar__form">
              <BlessSelect
                value={r.op}
                size="sm"
                aria-label={text.op}
                options={opsFor(field(r.field)).map((o) => ({
                  value: o,
                  label: words[opKey(field(r.field), o)]!,
                }))}
                onchange={(v) => patch(i, { op: v as BlessQueryOp })}
              />
              {#if !noValue(r.op)}
                {#if field(r.field)?.type === "select"}
                  <BlessSelect
                    value={r.value}
                    size="sm"
                    aria-label={text.value}
                    placeholder={text.value}
                    options={field(r.field)?.options ?? []}
                    onchange={(v) => patch(i, { value: String(v) })}
                  />
                {:else}
                  <BlessInput
                    value={r.value}
                    size="sm"
                    type={field(r.field)?.type ?? "text"}
                    aria-label={text.value}
                    onchange={(v) => patch(i, { value: String(v) })}
                    onkeydown={(e: KeyboardEvent) => {
                      if (!isComposing(e) && e.key === "Enter") editing = null;
                    }}
                  />
                {/if}
              {/if}
              <div class="bless-filterbar__actions">
                <BlessButton variant="ghost" size="sm" color="danger" onclick={() => remove(i)}>
                  {text.remove}
                </BlessButton>
                <BlessButton size="sm" onclick={() => (editing = null)}>{text.done}</BlessButton>
              </div>
            </div>
          </BlessPopover>
          <button
            type="button"
            class="bless-filterbar__x"
            {disabled}
            aria-label={`${text.remove}: ${field(r.field)?.label ?? r.field}`}
            onclick={() => remove(i)}
          >
            <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.75" />
            </svg>
          </button>
        </li>
      {/each}
    </ul>
  {/if}
  <span bind:this={addBtn}>
    <BlessPopover bind:open={adding} placement="bottom-start" title={text.add}>
      {#snippet anchor()}
        <BlessButton variant="outline" size="sm" {disabled}>+ {text.add}</BlessButton>
      {/snippet}
      <ul role="list" class="bless-filterbar__fields">
        {#each fields as f (f.name)}
          <li>
            <button type="button" class="bless-filterbar__pick" onclick={() => add(f)}>
              {f.label}
            </button>
          </li>
        {/each}
      </ul>
    </BlessPopover>
  </span>
  {#if rules.length}
    <BlessButton variant="ghost" size="sm" {disabled} onclick={() => (rules = [])}>
      {text.clear}
    </BlessButton>
  {/if}
</div>
