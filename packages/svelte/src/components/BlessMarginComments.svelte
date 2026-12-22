<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessDocBlock {
    id: string;
    text: string;
  }

  export interface BlessMarginComment {
    id: string;
    /** the id of the block that the comment is about */
    block: string;
    author: string;
    text: string;
    time?: string;
  }

  export interface BlessMarginCommentsLabels {
    comment: string;
    send: string;
    cancel: string;
    placeholder: string;
    on: (index: number) => string;
  }

  export interface BlessMarginCommentsProps extends BlessExpressionOptions {
    blocks: BlessDocBlock[];
    comments?: BlessMarginComment[];
    labels?: Partial<BlessMarginCommentsLabels>;
    onadd?: (block: string, text: string) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessMarginComments.css";

  let {
    expression,
    expressionMotion,
    blocks,
    comments = [],
    labels,
    onadd,
    class: className = "",
    ...rest
  }: BlessMarginCommentsProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessMarginComments");
  const text = $derived<BlessMarginCommentsLabels>({
    comment: "Comment",
    send: "Send",
    cancel: "Cancel",
    placeholder: "Write a comment",
    on: (i: number) => `Comments on part ${i}`,
    ...(pack() as Partial<BlessMarginCommentsLabels>),
    ...labels,
  });

  const byBlock = $derived.by(() => {
    const m = new Map<string, BlessMarginComment[]>();
    for (const c of comments) {
      const list = m.get(c.block);
      if (list) list.push(c);
      else m.set(c.block, [c]);
    }
    return m;
  });

  let open = $state<string | undefined>(undefined);
  let draft = $state("");
  let area = $state<HTMLTextAreaElement | undefined>();

  async function start(id: string) {
    open = id;
    draft = "";
    await tick();
    area?.focus();
  }

  function send(e: SubmitEvent, id: string) {
    e.preventDefault();
    const t = draft.trim();
    if (!t) return;
    onadd?.(id, t);
    open = undefined;
  }

  function onTextareaKeydown(e: KeyboardEvent) {
    if (e.key === "Escape") open = undefined;
  }
</script>

<div class={["bless-margin", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  {#each blocks as b, i (b.id)}
    {@const notes = byBlock.get(b.id) ?? []}
    <div
      class={["bless-margin__row", notes.length || open === b.id ? "has-notes" : ""]
        .filter(Boolean)
        .join(" ")}
    >
      <div class="bless-margin__block">{b.text}</div>
      <aside class="bless-margin__side" aria-label={text.on(i + 1)}>
        {#each notes as c (c.id)}
          <div class="bless-margin__note">
            <div class="bless-margin__who">
              <strong>{c.author}</strong>
              {#if c.time}
                <span class="bless-margin__time">{c.time}</span>
              {/if}
            </div>
            <div>{c.text}</div>
          </div>
        {/each}
        {#if open === b.id}
          <form class="bless-margin__form" onsubmit={(e) => send(e, b.id)}>
            <textarea
              bind:this={area}
              bind:value={draft}
              rows="3"
              aria-label={text.placeholder}
              placeholder={text.placeholder}
              onkeydown={onTextareaKeydown}></textarea>
            <div class="bless-margin__actions">
              <button type="submit" class="is-main">{text.send}</button>
              <button type="button" onclick={() => (open = undefined)}>{text.cancel}</button>
            </div>
          </form>
        {:else}
          <button type="button" class="bless-margin__add" onclick={() => start(b.id)}>
            + {text.comment}
          </button>
        {/if}
      </aside>
    </div>
  {/each}
</div>
