<script module lang="ts">
  import type { BlessQueryGroup, BlessQueryOp, BlessQueryRule } from "@blessing-ui/core/helpers/query";

  export interface BlessQueryGroupProps {
    group: BlessQueryGroup;
    depth: number;
    onremove?: () => void;
    onchange?: () => void;
    ongroupchange?: (group: BlessQueryGroup) => void;
  }
</script>

<script lang="ts">
  import {
    isGroup,
    noValue,
    opKey,
    opsFor,
    type BlessQueryField,
  } from "@blessing-ui/core/helpers/query";
  import { getContext } from "svelte";
  import { tick } from "svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessInput from "./BlessInput.svelte";
  import BlessSelect from "./BlessSelect.svelte";
  import { queryBuilderKey, type QueryBuilderContext } from "./BlessQueryBuilder.svelte";
  import QueryGroupView from "./BlessQueryGroup.svelte";

  let {
    group = $bindable<BlessQueryGroup>(),
    depth,
    onremove,
    onchange,
    ongroupchange,
  }: BlessQueryGroupProps = $props();

  const ctx = getContext<QueryBuilderContext>(queryBuilderKey);
  const fields = $derived(ctx.fields);
  const text = $derived(ctx.text);
  const maxDepth = $derived(ctx.maxDepth);
  const disabled = $derived(ctx.disabled);

  let actionsEl = $state<HTMLDivElement | undefined>();

  function field(name: string): BlessQueryField | undefined {
    return fields.find((f) => f.name === name);
  }
  const inputValue = (r: BlessQueryRule) =>
    field(r.field)?.type === "number" && r.value !== "" ? Number(r.value) : r.value;
  const opText = (f: BlessQueryField | undefined, op: BlessQueryOp) => text[opKey(f, op)]!;

  function setRules(rules: BlessQueryGroup["rules"]) {
    const next = { ...group, rules };
    group = next;
    ongroupchange?.(next);
    onchange?.();
  }
  function patch(i: number, p: Partial<BlessQueryRule>) {
    const r = { ...(group.rules[i] as BlessQueryRule), ...p };
    if (p.field !== undefined) {
      const ops = opsFor(field(p.field));
      if (!ops.includes(r.op)) r.op = ops[0]!;
      r.value = "";
    }
    setRules(group.rules.map((x, j) => (j === i ? r : x)));
  }
  const fresh = (): BlessQueryRule => ({
    field: fields[0]?.name ?? "",
    op: opsFor(fields[0])[0]!,
    value: "",
  });
  function remove(i: number) {
    setRules(group.rules.filter((_, j) => j !== i));
    tick().then(() => actionsEl?.querySelector<HTMLButtonElement>("button")?.focus());
  }
</script>

<div class="bless-query__group" role="group" aria-label={text.group}>
  <div class="bless-query__match">
    <BlessSelect
      value={group.match}
      size="sm"
      {disabled}
      aria-label={text.match}
      options={[
        { value: "all", label: text.all },
        { value: "any", label: text.any },
      ]}
      onchange={(v) => {
        if (v === "all" || v === "any") {
          const next = { ...group, match: v };
          group = next;
          ongroupchange?.(next);
          onchange?.();
        }
      }}
    />
    {#if depth > 1}
      <BlessButton
        variant="ghost"
        size="sm"
        {disabled}
        class="bless-query__remove-group"
        onclick={() => onremove?.()}
      >
        {text.removeGroup}
      </BlessButton>
    {/if}
  </div>
  <ul class="bless-query__rules" role="list">
    {#each group.rules as r, i (i)}
      <li class="bless-query__item">
        {#if isGroup(r)}
          <QueryGroupView
            group={r}
            depth={depth + 1}
            onremove={() => remove(i)}
            ongroupchange={(g: BlessQueryGroup) =>
              setRules(group.rules.map((x, j) => (j === i ? g : x)))}
            {onchange}
          />
        {:else}
          <div class="bless-query__rule">
            <BlessSelect
              value={r.field}
              size="sm"
              {disabled}
              aria-label={text.field}
              options={fields.map((f) => ({ value: f.name, label: f.label }))}
              onchange={(v) => patch(i, { field: String(v ?? "") })}
            />
            <BlessSelect
              value={r.op}
              size="sm"
              {disabled}
              aria-label={text.op}
              options={opsFor(field(r.field)).map((o) => ({
                value: o,
                label: opText(field(r.field), o),
              }))}
              onchange={(v) => patch(i, { op: v as BlessQueryOp })}
            />
            {#if !noValue(r.op)}
              {#if field(r.field)?.type === "select"}
                <BlessSelect
                  value={r.value}
                  size="sm"
                  {disabled}
                  aria-label={text.value}
                  placeholder={text.value}
                  options={field(r.field)?.options ?? []}
                  onchange={(v) => patch(i, { value: String(v ?? "") })}
                />
              {:else}
                <BlessInput
                  value={inputValue(r)}
                  size="sm"
                  type={field(r.field)?.type ?? "text"}
                  {disabled}
                  aria-label={text.value}
                  onchange={(v) => patch(i, { value: String(v) })}
                />
              {/if}
            {/if}
            <BlessButton
              variant="ghost"
              size="sm"
              icon
              {disabled}
              aria-label={text.remove}
              class="bless-query__remove"
              onclick={() => remove(i)}
            >
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.5" />
              </svg>
            </BlessButton>
          </div>
        {/if}
      </li>
    {/each}
  </ul>
  <div class="bless-query__actions" bind:this={actionsEl}>
    <BlessButton
      variant="outline"
      size="sm"
      {disabled}
      onclick={() => setRules([...group.rules, fresh()])}
    >
      {text.addRule}
    </BlessButton>
    {#if depth < maxDepth}
      <BlessButton
        variant="ghost"
        size="sm"
        {disabled}
        onclick={() => setRules([...group.rules, { match: "all", rules: [fresh()] }])}
      >
        {text.addGroup}
      </BlessButton>
    {/if}
  </div>
</div>