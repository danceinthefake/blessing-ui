<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessKeyValue {
    key: string;
    value: string;
    enabled?: boolean;
  }

  export interface BlessKeyValueEditorLabels {
    key: string;
    value: string;
    enabled: string;
    remove: string;
    duplicate: string;
  }

  export interface BlessKeyValueEditorProps extends BlessExpressionOptions {
    toggle?: boolean;
    secret?: boolean;
    disabled?: boolean;
    rows?: BlessKeyValue[];
    labels?: Partial<BlessKeyValueEditorLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/check-target.css";
  import { tick } from "svelte";
  import { useFieldState } from "../runes/useFieldId.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessKeyValueEditor.css";

  let {
    expression,
    expressionMotion,
    toggle = false,
    secret = false,
    disabled = false,
    rows = $bindable<BlessKeyValue[]>([]),
    labels,
    class: className = "",
    ...rest
  }: BlessKeyValueEditorProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessKeyValueEditor");
  const text = $derived<BlessKeyValueEditorLabels>({
    key: "Key",
    value: "Value",
    enabled: "On",
    remove: "Remove",
    duplicate: "This key is used more than once",
    ...(pack() as Partial<BlessKeyValueEditorLabels>),
    ...labels,
  });

  let root = $state<HTMLElement | undefined>();
  const fs = useFieldState();

  const shown = $derived([...rows, { key: "", value: "", enabled: true }]);
  const dupes = $derived.by(() => {
    const seen = new Map<string, number>();
    for (const r of rows) if (r.key) seen.set(r.key, (seen.get(r.key) ?? 0) + 1);
    return new Set([...seen].filter(([, n]) => n > 1).map(([k]) => k));
  });

  function edit(i: number, patch: Partial<BlessKeyValue>) {
    const next = [...rows];
    next[i] = { ...(next[i] ?? { key: "", value: "", enabled: true }), ...patch };
    rows = next;
  }

  function remove(i: number) {
    rows = rows.filter((_, j) => j !== i);
    tick().then(() => root?.querySelectorAll<HTMLElement>(".bless-kv__key")[i]?.focus());
  }
</script>

<div
  bind:this={root}
  class={["bless-kv", toggle ? "bless-kv--toggle" : "", className].filter(Boolean).join(" ")}
  role="group"
  aria-labelledby={fs.labelledby}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-kv__head" aria-hidden="true">
    {#if toggle}
      <span></span>
    {/if}
    <span>{text.key}</span>
    <span>{text.value}</span>
    <span></span>
  </div>
  {#each shown as r, i (i)}
    <div
      class={["bless-kv__row", toggle && r.enabled === false ? "bless-kv__row--off" : ""]
        .filter(Boolean)
        .join(" ")}
    >
      {#if toggle}
        <label class="bless-check-target">
          <input
            type="checkbox"
            class="bless-kv__on"
            checked={r.enabled !== false}
            disabled={disabled || i === rows.length}
            aria-label={`${text.enabled} ${i + 1}`}
            onchange={(e) => edit(i, { enabled: (e.currentTarget as HTMLInputElement).checked })}
          />
        </label>
      {/if}
      <input
        class="bless-kv__input bless-kv__key"
        value={r.key}
        {disabled}
        placeholder={text.key}
        aria-label={`${text.key} ${i + 1}`}
        aria-invalid={dupes.has(r.key) ? "true" : undefined}
        title={dupes.has(r.key) ? text.duplicate : undefined}
        spellcheck={false}
        autocomplete="off"
        oninput={(e) => edit(i, { key: (e.currentTarget as HTMLInputElement).value })}
      />
      <input
        class="bless-kv__input"
        type={secret ? "password" : "text"}
        value={r.value}
        {disabled}
        placeholder={text.value}
        aria-label={`${text.value} ${i + 1}`}
        spellcheck={false}
        autocomplete="off"
        oninput={(e) => edit(i, { value: (e.currentTarget as HTMLInputElement).value })}
      />
      {#if i < rows.length}
        <button
          type="button"
          class="bless-kv__remove"
          {disabled}
          aria-label={`${text.remove} ${r.key || i + 1}`}
          onclick={() => remove(i)}
        >
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.5" />
          </svg>
        </button>
      {:else}
        <span></span>
      {/if}
    </div>
  {/each}
  {#if dupes.size}
    <p class="bless-kv__error" role="status">{text.duplicate}</p>
  {/if}
</div>
