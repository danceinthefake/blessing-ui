<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessVersion {
    id: string;
    label?: string;
    author: string;
    avatar?: string;
    time: string;
    summary?: string;
    added?: number;
    removed?: number;
  }

  export interface BlessVersionHistoryProps extends BlessExpressionOptions {
    versions: BlessVersion[];
    selected?: string;
    labels?: Partial<{
      title: string;
      current: string;
      restore: string;
      changes: (added: number, removed: number) => string;
    }>;
    class?: string;
    onrestore?: (id: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import "@blessing-ui/core/styles/components/BlessVersionHistory.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    versions,
    selected = $bindable<string | undefined>(),
    labels,
    class: className = "",
    onrestore,
    ...rest
  }: BlessVersionHistoryProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessVersionHistory");
  const text = $derived({
    title: "Version history",
    current: "Current",
    restore: "Restore",
    changes: (a: number, r: number) => `${a} added, ${r} removed`,
    ...(pack() as Partial<Record<string, unknown>>),
    ...labels,
  });

  const activeId = $derived(selected ?? versions[0]?.id);
</script>

<section
  class={["bless-versions", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <ol class="bless-stagger bless-versions__list">
    {#each versions as v, i (v.id)}
      <li
        class={["bless-versions__item", activeId === v.id ? "is-selected" : ""]
          .filter(Boolean)
          .join(" ")}
      >
        <button
          type="button"
          class="bless-versions__pick"
          aria-pressed={activeId === v.id}
          onclick={() => {
            selected = v.id;
          }}
        >
          <span class="bless-versions__line">
            <strong>{v.label ?? v.time}</strong>
            {#if i === 0}
              <span class="bless-versions__current">{text.current}</span>
            {/if}
          </span>
          <span class="bless-versions__who">
            <BlessAvatar name={v.author} src={v.avatar} alt="" size="xs" />
            {v.author}{#if v.label}{" · "}{v.time}{/if}
          </span>
          {#if v.summary}
            <span class="bless-versions__summary">{v.summary}</span>
          {/if}
          {#if v.added !== undefined || v.removed !== undefined}
            <span class="bless-versions__diff">
              <span aria-hidden="true">
                <b class="is-add">+{v.added ?? 0}</b> <b class="is-del">−{v.removed ?? 0}</b>
              </span>
              <span class="bless-sr">{text.changes(v.added ?? 0, v.removed ?? 0)}</span>
            </span>
          {/if}
        </button>
        {#if i > 0}
          <button
            type="button"
            class="bless-versions__restore"
            aria-label={`${text.restore}: ${v.label ?? v.time}`}
            onclick={() => onrestore?.(v.id)}
          >
            {text.restore}
          </button>
        {/if}
      </li>
    {/each}
  </ol>
</section>
