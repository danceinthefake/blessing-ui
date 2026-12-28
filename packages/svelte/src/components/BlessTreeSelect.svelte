<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessTreeNode } from "@blessing-ui/core/helpers/tree";

  export interface BlessTreeSelectProps extends BlessExpressionOptions {
    id?: string;
    nodes: BlessTreeNode[];
    value?: string | string[] | undefined;
    multiple?: boolean;
    placeholder?: string;
    leafOnly?: boolean;
    disabled?: boolean;
    invalid?: boolean;
    label?: string;
    size?: "sm" | "md" | "lg";
    class?: string;
    onselect?: (node: BlessTreeNode, id: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { tick } from "svelte";
  import { useFieldId, useFieldState } from "../runes/useFieldId.svelte";
  import BlessChip from "./BlessChip.svelte";
  import BlessPopover from "./BlessPopover.svelte";
  import BlessTree from "./BlessTree.svelte";
  import "@blessing-ui/core/styles/components/BlessTreeSelect.css";

  let {
    expression,
    expressionMotion,
    id: idProp,
    nodes,
    value = $bindable<string | string[] | undefined>(),
    multiple = false,
    placeholder = "Select…",
    leafOnly = false,
    disabled = false,
    invalid = false,
    label,
    size = "md",
    class: className = "",
    onselect,
    ...rest
  }: BlessTreeSelectProps = $props();

  let open = $state(false);
  const generatedId = $props.id();
  const fieldId = useFieldId(() => idProp, generatedId);
  const fs = useFieldState();
  let panel = $state<HTMLElement | undefined>();

  $effect(() => {
    if (!open) return;
    let cancelled = false;
    tick().then(() =>
      requestAnimationFrame(() => {
        if (cancelled) return;
        const rows = panel?.querySelectorAll<HTMLElement>(".bless-tree__row");
        (panel?.querySelector<HTMLElement>(".bless-tree__row--selected") ?? rows?.[0])?.focus();
      }),
    );
    return () => {
      cancelled = true;
    };
  });

  function labelOf(id: string, list = nodes, path = ""): string | undefined {
    for (const [i, n] of list.entries()) {
      const nid = n.id ?? (path ? `${path}/${i}` : String(i));
      if (nid === id) return n.label;
      const r = n.children && labelOf(id, n.children, nid);
      if (r) return r;
    }
  }

  const chosen = $derived(Array.isArray(value) ? value : value ? [value] : []);
  const single = $derived(!multiple && chosen[0] ? labelOf(chosen[0]) : "");

  function remove(id: string) {
    value = chosen.filter((x) => x !== id);
  }

  function onKey(e: KeyboardEvent) {
    if (disabled) return;
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
      e.preventDefault();
      open = e.key === "ArrowDown" ? true : !open;
    } else if (e.key === "Backspace" && multiple && chosen.length) {
      remove(chosen[chosen.length - 1]!);
    }
  }

  function handleSelect(n: BlessTreeNode, path: string) {
    if (leafOnly && n.children?.length) return;
    const nid = n.id ?? path;
    onselect?.(n, nid);
    if (multiple) {
      value = chosen.includes(nid) ? chosen.filter((x) => x !== nid) : [...chosen, nid];
    } else {
      value = nid;
      open = false;
    }
  }
</script>

<BlessPopover
  bind:open
  placement="bottom-start"
  class={["bless-treeselect", className].filter(Boolean).join(" ")}
  triggerMode={disabled ? "manual" : "click"}
  {...rest}
  {expression}
  {expressionMotion}
>
  {#snippet anchor()}
    <div
      id={fieldId()}
      role="combobox"
      tabindex={disabled ? -1 : 0}
      class={[
        "bless-treeselect__trigger",
        `bless-treeselect__trigger--${size}`,
        invalid || fs.invalid ? "bless-treeselect__trigger--invalid" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-disabled={disabled || undefined}
      aria-label={label ?? (fs.inField ? undefined : "Tree select")}
      aria-labelledby={label ? undefined : fs.labelledby}
      aria-invalid={invalid || fs.invalid || undefined}
      aria-describedby={fs.describedby}
      aria-haspopup="tree"
      aria-controls={`${fieldId()}-tree`}
      aria-expanded={open}
      onkeydown={onKey}
    >
      {#if multiple && chosen.length}
        <span class="bless-treeselect__chips">
          {#each chosen as c (c)}
            <BlessChip label={labelOf(c) ?? c} size="sm" />
          {/each}
        </span>
      {:else}
        <span
          class={["bless-treeselect__text", !single ? "bless-treeselect__text--empty" : ""]
            .filter(Boolean)
            .join(" ")}
        >
          {single || placeholder}
        </span>
      {/if}
      <span class="bless-treeselect__chevron" aria-hidden="true"></span>
    </div>
  {/snippet}
  {#snippet children()}
    <div bind:this={panel} class="bless-treeselect__panel">
      <BlessTree
        id={`${fieldId()}-tree`}
        {nodes}
        selected={multiple ? undefined : (value as string | undefined)}
        label={label ?? "Tree select"}
        onselect={handleSelect}
      />
    </div>
  {/snippet}
</BlessPopover>
