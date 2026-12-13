<script module lang="ts">
  export type BlessContextKind = "file" | "page" | "image" | "folder" | "selection";
  export interface BlessContextItem {
    id: string;
    label: string;
    kind: BlessContextKind;
    detail?: string;
  }

  export interface BlessContextChipsLabels extends Record<BlessContextKind, string> {
    list: string;
    add: string;
    remove: string;
  }

  export interface BlessContextChipsProps {
    items: BlessContextItem[];
    addable?: boolean;
    labels?: Partial<BlessContextChipsLabels>;
    class?: string;
    onremove?: (id: string) => void;
    onadd?: () => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessContextChips.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessChip from "./BlessChip.svelte";

  let {
    items,
    addable = false,
    labels,
    class: className = "",
    onremove,
    onadd,
    ...rest
  }: BlessContextChipsProps = $props();

  const pack = useLabelPack("BlessContextChips");
  const text = $derived<BlessContextChipsLabels>({
    file: "File",
    page: "Page",
    image: "Image",
    folder: "Folder",
    selection: "Selection",
    list: "Context for the message",
    add: "Add context",
    remove: "Remove",
    ...(pack() as Partial<BlessContextChipsLabels>),
    ...labels,
  });
</script>

<div class={["bless-ctxchips", className].filter(Boolean).join(" ")} {...rest}>
  {#if items.length}
    <ul class="bless-ctxchips__list" role="list" aria-label={text.list}>
      {#each items as c (c.id)}
        <li>
          <BlessChip
            label={c.label}
            size="sm"
            removable
            labels={{ remove: text.remove }}
            onremove={() => onremove?.(c.id)}
          >
            <span class="bless-ctxchips__kind">{text[c.kind]}</span>
            <span class="bless-ctxchips__name">{c.label}</span>
            {#if c.detail}
              <span class="bless-ctxchips__detail">{c.detail}</span>
            {/if}
          </BlessChip>
        </li>
      {/each}
    </ul>
  {/if}
  {#if addable}
    <button type="button" class="bless-ctxchips__add" onclick={() => onadd?.()}>+ {text.add}</button>
  {/if}
</div>